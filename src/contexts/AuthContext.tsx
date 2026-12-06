import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import { EligibilityInput } from '../data/eligibilityEngine';
import {
  AspirantProgressState,
  loadEligibilityInput,
  loadProgressState,
  saveEligibilityInput,
  saveProgressState,
} from '../data/storage';
import {
  AspirantDossierDoc,
  bootstrapNewUserDocs,
  fetchUserCloudBundle,
  PreferredService,
  saveDossierToCloud,
  saveProgressToCloud,
  saveUserAccountUpdate,
  TargetExam,
  UserAccountDoc,
} from '../services/firestoreSync';

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  syncing: boolean;
  authError: string | null;
  account: UserAccountDoc | null;
  dossier: AspirantDossierDoc | null;
  eligibilityInput: EligibilityInput;
  progress: AspirantProgressState;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  updateEligibility: (next: EligibilityInput) => void;
  updateProgress: (updater: (prev: AspirantProgressState) => AspirantProgressState) => void;
  saveProfileDossier: (updates: {
    fullName: string;
    preferredService: PreferredService;
    targetExam: TargetExam;
    eligibility: EligibilityInput;
  }) => Promise<void>;
  completeOnboarding: (targetExam: TargetExam, preferredService: PreferredService) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [account, setAccount] = useState<UserAccountDoc | null>(null);
  const [dossier, setDossier] = useState<AspirantDossierDoc | null>(null);
  const [eligibilityInput, setEligibilityInput] = useState<EligibilityInput>(() => loadEligibilityInput());
  const [progress, setProgress] = useState<AspirantProgressState>(() => loadProgressState());

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setAuthError(null);

      if (!firebaseUser) {
        setAccount(null);
        setDossier(null);
        setAuthReady(true);
        return;
      }

      if (!firebaseUser.emailVerified) {
        setAuthError('Your Google account email must be verified to sync cloud data.');
        setAuthReady(true);
        return;
      }

      setSyncing(true);
      try {
        const bundle = await fetchUserCloudBundle(firebaseUser.uid);
        if (!bundle.account || !bundle.dossier) {
          const localElig = loadEligibilityInput();
          const localProg = loadProgressState();
          const created = await bootstrapNewUserDocs({
            uid: firebaseUser.uid,
            email: firebaseUser.email ?? '',
            displayName: firebaseUser.displayName ?? 'Officer Aspirant',
            initialProgress: localProg,
            initialEligibility: localElig,
          });
          setAccount(created.account);
          setDossier(created.dossier);
        } else {
          setAccount(bundle.account);
          setDossier(bundle.dossier);
          const syncedElig: EligibilityInput = {
            dob: bundle.dossier.dob || loadEligibilityInput().dob,
            gender: bundle.dossier.gender,
            maritalStatus: bundle.dossier.maritalStatus,
            education: bundle.dossier.education,
            expectedGradYear: bundle.dossier.expectedGradYear,
            hasPhysicsMaths102: bundle.dossier.hasPhysicsMaths102,
            hasDgcaCpl: bundle.dossier.hasDgcaCpl,
          };
          setEligibilityInput(syncedElig);
          saveEligibilityInput(syncedElig);

          if (bundle.progress) {
            const mergedProgress: AspirantProgressState = {
              ...loadProgressState(),
              ...bundle.progress,
              plannerTasks:
                bundle.progress.plannerTasks.length > 0
                  ? bundle.progress.plannerTasks
                  : loadProgressState().plannerTasks,
            };
            setProgress(mergedProgress);
            saveProgressState(mergedProgress);
          }
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unable to sync aspirant profile.';
        setAuthError(msg);
      } finally {
        setSyncing(false);
        setAuthReady(true);
      }
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign-in cancelled or failed.';
      setAuthError(msg);
    }
  }, []);

  const signOutUser = useCallback(async () => {
    setAuthError(null);
    await signOut(auth);
  }, []);

  const updateEligibility = useCallback((next: EligibilityInput) => {
    setEligibilityInput(next);
    saveEligibilityInput(next);
  }, []);

  const updateProgress = useCallback(
    (updater: (prev: AspirantProgressState) => AspirantProgressState) => {
      setProgress((prev) => {
        const next = saveProgressState(updater(prev));
        if (user && user.emailVerified) {
          void saveProgressToCloud(user.uid, next).catch((e) => {
            console.error(e);
          });
        }
        return next;
      });
    },
    [user]
  );

  const saveProfileDossier = useCallback(
    async (updates: {
      fullName: string;
      preferredService: PreferredService;
      targetExam: TargetExam;
      eligibility: EligibilityInput;
    }) => {
      setEligibilityInput(updates.eligibility);
      saveEligibilityInput(updates.eligibility);

      if (!user || !user.emailVerified) return;

      const nextDossier: AspirantDossierDoc = {
        uid: user.uid,
        email: user.email ?? dossier?.email ?? '',
        fullName: updates.fullName.trim() || user.displayName || 'Officer Aspirant',
        preferredService: updates.preferredService,
        ...updates.eligibility,
      };
      setDossier(nextDossier);
      await saveDossierToCloud(nextDossier);
      await saveUserAccountUpdate(user.uid, {
        displayName: nextDossier.fullName,
        targetExam: updates.targetExam,
        onboardingComplete: true,
      });
      setAccount((prev) =>
        prev
          ? { ...prev, displayName: nextDossier.fullName, targetExam: updates.targetExam, onboardingComplete: true }
          : prev
      );
    },
    [user, dossier]
  );

  const completeOnboarding = useCallback(
    async (targetExam: TargetExam, preferredService: PreferredService) => {
      if (!user || !user.emailVerified) return;
      await saveUserAccountUpdate(user.uid, { targetExam, onboardingComplete: true });
      setAccount((prev) => (prev ? { ...prev, targetExam, onboardingComplete: true } : prev));
      if (dossier) {
        const updatedDossier = { ...dossier, preferredService };
        setDossier(updatedDossier);
        await saveDossierToCloud(updatedDossier);
      }
    },
    [user, dossier]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        authReady,
        syncing,
        authError,
        account,
        dossier,
        eligibilityInput,
        progress,
        signInWithGoogle,
        signOutUser,
        updateEligibility,
        updateProgress,
        saveProfileDossier,
        completeOnboarding,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
