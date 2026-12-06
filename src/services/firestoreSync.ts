import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { DEFAULT_ELIGIBILITY_INPUT, EligibilityInput } from '../data/eligibilityEngine';
import { AspirantProgressState } from '../data/storage';

export type TargetExam = 'NDA' | 'CDS' | 'AFCAT' | 'OTA' | 'UNDECIDED';
export type PreferredService = 'Army' | 'Navy' | 'Air Force' | 'Any';

export interface UserAccountDoc {
  uid: string;
  displayName: string;
  onboardingComplete: boolean;
  targetExam: TargetExam;
}

export interface AspirantDossierDoc extends EligibilityInput {
  uid: string;
  email: string;
  fullName: string;
  preferredService: PreferredService;
}

function clampString(val: string, maxLen: number, fallback = ''): string {
  const clean = (val ?? fallback).trim();
  return clean.slice(0, maxLen);
}

export async function fetchUserCloudBundle(uid: string): Promise<{
  account: UserAccountDoc | null;
  dossier: AspirantDossierDoc | null;
  progress: AspirantProgressState | null;
}> {
  const userPath = `users/${uid}`;
  const dossierPath = `users/${uid}/dossier/profile`;
  const progressPath = `users/${uid}/progress/state`;

  let account: UserAccountDoc | null = null;
  let dossier: AspirantDossierDoc | null = null;
  let progress: AspirantProgressState | null = null;

  try {
    const userSnap = await getDoc(doc(db, 'users', uid));
    if (userSnap.exists()) {
      const data = userSnap.data();
      account = {
        uid: String(data.uid ?? uid),
        displayName: String(data.displayName ?? 'Aspirant'),
        onboardingComplete: Boolean(data.onboardingComplete),
        targetExam: (data.targetExam as TargetExam) ?? 'UNDECIDED',
      };
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, userPath);
  }

  try {
    const dossierSnap = await getDoc(doc(db, 'users', uid, 'dossier', 'profile'));
    if (dossierSnap.exists()) {
      const d = dossierSnap.data();
      dossier = {
        uid: String(d.uid ?? uid),
        email: String(d.email ?? ''),
        fullName: String(d.fullName ?? 'Aspirant'),
        dob: String(d.dob ?? DEFAULT_ELIGIBILITY_INPUT.dob),
        gender: d.gender === 'female' ? 'female' : 'male',
        maritalStatus: d.maritalStatus === 'married' ? 'married' : 'unmarried',
        education: (d.education as EligibilityInput['education']) ?? DEFAULT_ELIGIBILITY_INPUT.education,
        expectedGradYear: Number(d.expectedGradYear ?? DEFAULT_ELIGIBILITY_INPUT.expectedGradYear),
        hasPhysicsMaths102: Boolean(d.hasPhysicsMaths102),
        hasDgcaCpl: Boolean(d.hasDgcaCpl),
        preferredService: (d.preferredService as PreferredService) ?? 'Any',
      };
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, dossierPath);
  }

  try {
    const progSnap = await getDoc(doc(db, 'users', uid, 'progress', 'state'));
    if (progSnap.exists()) {
      const p = progSnap.data();
      progress = {
        completedTopics: Array.isArray(p.completedTopics) ? (p.completedTopics as string[]).slice(0, 150) : [],
        plannerTasks: Array.isArray(p.plannerTasks) ? (p.plannerTasks as AspirantProgressState['plannerTasks']).slice(0, 60) : [],
        pyqAttempted: Number(p.pyqAttempted ?? 0),
        pyqCorrect: Number(p.pyqCorrect ?? 0),
        mockScores: Array.isArray(p.mockScores) ? (p.mockScores as AspirantProgressState['mockScores']).slice(0, 30) : [],
        ssbHistory: [],
        streakDays: Number(p.streakDays ?? 1),
        lastActiveDate: String(p.lastActiveDate ?? new Date().toISOString().slice(0, 10)),
      };
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, progressPath);
  }

  return { account, dossier, progress };
}

export async function bootstrapNewUserDocs(params: {
  uid: string;
  email: string;
  displayName: string;
  initialProgress: AspirantProgressState;
  initialEligibility: EligibilityInput;
}): Promise<{ account: UserAccountDoc; dossier: AspirantDossierDoc }> {
  const { uid, email, displayName, initialProgress, initialEligibility } = params;
  const safeName = clampString(displayName || 'Officer Aspirant', 120, 'Officer Aspirant');
  const safeEmail = clampString(email, 254);

  const account: UserAccountDoc = {
    uid,
    displayName: safeName,
    onboardingComplete: false,
    targetExam: 'UNDECIDED',
  };

  const dossier: AspirantDossierDoc = {
    uid,
    email: safeEmail,
    fullName: safeName,
    dob: /^\d{4}-\d{2}-\d{2}$/.test(initialEligibility.dob) ? initialEligibility.dob : DEFAULT_ELIGIBILITY_INPUT.dob,
    gender: initialEligibility.gender,
    maritalStatus: initialEligibility.maritalStatus,
    education: initialEligibility.education,
    expectedGradYear: Math.min(2040, Math.max(2015, Math.round(initialEligibility.expectedGradYear))),
    hasPhysicsMaths102: Boolean(initialEligibility.hasPhysicsMaths102),
    hasDgcaCpl: Boolean(initialEligibility.hasDgcaCpl),
    preferredService: 'Any',
  };

  const batch = writeBatch(db);
  batch.set(doc(db, 'users', uid), {
    ...account,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  batch.set(doc(db, 'users', uid, 'dossier', 'profile'), {
    ...dossier,
    updatedAt: serverTimestamp(),
  });
  batch.set(doc(db, 'users', uid, 'progress', 'state'), {
    uid,
    completedTopics: initialProgress.completedTopics.slice(0, 150),
    plannerTasks: initialProgress.plannerTasks.slice(0, 60),
    pyqAttempted: Math.max(0, Math.round(initialProgress.pyqAttempted)),
    pyqCorrect: Math.max(0, Math.min(initialProgress.pyqAttempted, Math.round(initialProgress.pyqCorrect))),
    mockScores: initialProgress.mockScores.slice(0, 30),
    ssbCount: initialProgress.ssbHistory.length,
    streakDays: Math.max(0, Math.round(initialProgress.streakDays)),
    lastActiveDate: clampString(initialProgress.lastActiveDate, 10, new Date().toISOString().slice(0, 10)),
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `users/${uid}`);
  }

  return { account, dossier };
}

export async function saveUserAccountUpdate(
  uid: string,
  updates: Partial<Pick<UserAccountDoc, 'displayName' | 'onboardingComplete' | 'targetExam'>>
): Promise<void> {
  const path = `users/${uid}`;
  try {
    const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
    if (updates.displayName !== undefined) payload.displayName = clampString(updates.displayName, 120, 'Aspirant');
    if (updates.onboardingComplete !== undefined) payload.onboardingComplete = Boolean(updates.onboardingComplete);
    if (updates.targetExam !== undefined) payload.targetExam = updates.targetExam;
    await updateDoc(doc(db, 'users', uid), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function saveDossierToCloud(dossier: AspirantDossierDoc): Promise<void> {
  const path = `users/${dossier.uid}/dossier/profile`;
  const payload = {
    uid: dossier.uid,
    email: clampString(dossier.email, 254),
    fullName: clampString(dossier.fullName, 120, 'Aspirant'),
    dob: /^\d{4}-\d{2}-\d{2}$/.test(dossier.dob) ? dossier.dob : '',
    gender: dossier.gender,
    maritalStatus: dossier.maritalStatus,
    education: clampString(dossier.education, 40, 'btech_y3'),
    expectedGradYear: Math.min(2040, Math.max(2015, Math.round(dossier.expectedGradYear))),
    hasPhysicsMaths102: Boolean(dossier.hasPhysicsMaths102),
    hasDgcaCpl: Boolean(dossier.hasDgcaCpl),
    preferredService: dossier.preferredService,
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'users', dossier.uid, 'dossier', 'profile'), payload, { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function saveProgressToCloud(uid: string, progress: AspirantProgressState): Promise<void> {
  const path = `users/${uid}/progress/state`;
  const pyqAttempted = Math.max(0, Math.min(50000, Math.round(progress.pyqAttempted)));
  const pyqCorrect = Math.max(0, Math.min(pyqAttempted, Math.round(progress.pyqCorrect)));

  const payload = {
    uid,
    completedTopics: progress.completedTopics.slice(0, 150),
    plannerTasks: progress.plannerTasks.slice(0, 60),
    pyqAttempted,
    pyqCorrect,
    mockScores: progress.mockScores.slice(0, 30),
    ssbCount: Math.max(0, Math.min(5000, progress.ssbHistory.length)),
    streakDays: Math.max(0, Math.min(5000, Math.round(progress.streakDays))),
    lastActiveDate: clampString(progress.lastActiveDate, 10, new Date().toISOString().slice(0, 10)),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'users', uid, 'progress', 'state'), payload, { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}
