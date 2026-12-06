import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, LogOut, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useAuth } from '../contexts/AuthContext';
import { PreferredService, TargetExam } from '../services/firestoreSync';

interface AuthPageProps {
  onNavigate: (pageId: string) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onNavigate }) => {
  const {
    user,
    authReady,
    syncing,
    authError,
    account,
    signInWithGoogle,
    signOutUser,
    completeOnboarding,
  } = useAuth();

  const [targetExam, setTargetExam] = useState<TargetExam>('CDS');
  const [preferredService, setPreferredService] = useState<PreferredService>('Army');
  const [savingOnboarding, setSavingOnboarding] = useState(false);

  const handleOnboarding = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingOnboarding(true);
    try {
      await completeOnboarding(targetExam, preferredService);
      onNavigate('dashboard');
    } finally {
      setSavingOnboarding(false);
    }
  };

  return (
    <div>
      <PageHeader
        category="Aspirant Portal"
        title="Sign In & Cloud Synchronization"
        description="Authenticate with Google to synchronize your Daily Study Planner, syllabus progress, mock history, and private aspirant dossier across devices."
        meta={['Firebase Authentication', 'Private Cloud Dossier']}
      />

      <div className="max-w-xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 sm:p-8 space-y-6">
          {authError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 bg-rose-950/40 border border-rose-500/40 rounded p-4 text-xs text-rose-200"
            >
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{authError}</span>
            </div>
          )}

          {!authReady || syncing ? (
            <div className="py-8 text-center text-sm text-slate-400">
              Checking aspirant session...
            </div>
          ) : !user ? (
            <div className="space-y-5">
              <div className="space-y-2">
                <h2 className="text-2xl font-display font-bold text-white">
                  Sign In to BRAVO FORGE
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  All 29 preparation modules work locally out of the box. Sign in with Google to
                  back up your study tasks, mock scores, and eligibility dossier to Firestore.
                </p>
              </div>

              <button
                type="button"
                onClick={signInWithGoogle}
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] font-semibold text-sm rounded transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Continue with Google</span>
              </button>
            </div>
          ) : account && !account.onboardingComplete ? (
            <form onSubmit={handleOnboarding} className="space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-mono text-[#34D399]">Step 1 · Aspirant Onboarding</p>
                <h2 className="text-2xl font-display font-bold text-white">
                  Welcome, {account.displayName}
                </h2>
                <p className="text-xs text-slate-400">
                  Set your primary target exam and preferred branch to personalise your Command Dashboard.
                </p>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="onb-exam" className="block text-xs font-medium text-slate-300">
                  Primary Officer Exam
                </label>
                <select
                  id="onb-exam"
                  value={targetExam}
                  onChange={(e) => setTargetExam(e.target.value as TargetExam)}
                  className="w-full bg-[#101B2D] border border-slate-700 rounded px-3.5 py-2.5 text-sm text-white"
                >
                  <option value="NDA">NDA</option>
                  <option value="CDS">CDS (IMA / INA / AFA)</option>
                  <option value="AFCAT">AFCAT</option>
                  <option value="OTA">OTA</option>
                  <option value="UNDECIDED">Undecided / Exploring</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="onb-svc" className="block text-xs font-medium text-slate-300">
                  Preferred Armed Force
                </label>
                <select
                  id="onb-svc"
                  value={preferredService}
                  onChange={(e) => setPreferredService(e.target.value as PreferredService)}
                  className="w-full bg-[#101B2D] border border-slate-700 rounded px-3.5 py-2.5 text-sm text-white"
                >
                  <option value="Army">Indian Army</option>
                  <option value="Navy">Indian Navy</option>
                  <option value="Air Force">Indian Air Force</option>
                  <option value="Any">Any Service</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={savingOnboarding}
                className="w-full py-3 bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] font-semibold text-sm rounded cursor-pointer disabled:opacity-50"
              >
                {savingOnboarding ? 'Activating Command HQ...' : 'Complete Onboarding'}
              </button>
            </form>
          ) : (
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#34D399] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-xl font-display font-bold text-white">
                    Signed in as {account?.displayName || user.displayName}
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">{user.email}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  className="px-4 py-2 bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] text-xs font-semibold rounded cursor-pointer"
                >
                  Go to Dashboard
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('profile')}
                  className="px-4 py-2 border border-slate-700 text-xs font-medium text-slate-200 rounded cursor-pointer"
                >
                  Manage Private Dossier
                </button>
                <button
                  type="button"
                  onClick={signOutUser}
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-700 text-xs text-rose-300 hover:border-rose-500/50 rounded cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
