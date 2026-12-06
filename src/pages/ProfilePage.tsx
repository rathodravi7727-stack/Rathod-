import React, { useEffect, useState } from 'react';
import { CheckCircle2, Save } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useAuth } from '../contexts/AuthContext';
import { EDUCATION_OPTIONS, EducationLevel, getSuggestedGradYear } from '../data/eligibilityEngine';
import { PreferredService, TargetExam } from '../services/firestoreSync';

interface ProfilePageProps {
  onNavigate: (pageId: string) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ onNavigate }) => {
  const { user, account, dossier, eligibilityInput, saveProfileDossier } = useAuth();

  const [fullName, setFullName] = useState(
    dossier?.fullName || account?.displayName || 'Officer Aspirant'
  );
  const [targetExam, setTargetExam] = useState<TargetExam>(account?.targetExam ?? 'UNDECIDED');
  const [preferredService, setPreferredService] = useState<PreferredService>(
    dossier?.preferredService ?? 'Any'
  );
  const [elig, setElig] = useState(eligibilityInput);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (dossier) {
      setFullName(dossier.fullName);
      setPreferredService(dossier.preferredService);
    }
    if (account) {
      setTargetExam(account.targetExam);
    }
  }, [dossier, account]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedNotice(false);
    try {
      await saveProfileDossier({
        fullName,
        preferredService,
        targetExam,
        eligibility: elig,
      });
      setSavedNotice(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <PageHeader
        category="Aspirant Portal"
        title="Aspirant Private Dossier"
        description="Maintain your personal details, target commission, and eligibility parameters in one place. Your PII is isolated strictly to your signed-in account."
        meta={[user ? dossier?.email || user.email || 'Signed In' : 'Guest Mode (Local Storage)']}
        action={
          !user ? (
            <a
              href="/login.html"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('auth');
              }}
              className="px-4 py-2 bg-[#D4AF37] text-[#060B14] text-xs font-semibold rounded"
            >
              Sign In for Cloud Sync
            </a>
          ) : undefined
        }
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <form
          onSubmit={handleSubmit}
          className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 sm:p-8 space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label htmlFor="prof-name" className="block text-xs font-medium text-slate-300">
                Full Name
              </label>
              <input
                id="prof-name"
                type="text"
                required
                maxLength={120}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-[#101B2D] border border-slate-700 rounded px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="prof-dob" className="block text-xs font-medium text-slate-300">
                Date of Birth
              </label>
              <input
                id="prof-dob"
                type="date"
                value={elig.dob}
                onChange={(e) => setElig({ ...elig, dob: e.target.value })}
                className="w-full bg-[#101B2D] border border-slate-700 rounded px-3.5 py-2 text-sm font-mono text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="prof-exam" className="block text-xs font-medium text-slate-300">
                Primary Target Exam
              </label>
              <select
                id="prof-exam"
                value={targetExam}
                onChange={(e) => setTargetExam(e.target.value as TargetExam)}
                className="w-full bg-[#101B2D] border border-slate-700 rounded px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="NDA">NDA</option>
                <option value="CDS">CDS (IMA / INA / AFA)</option>
                <option value="AFCAT">AFCAT</option>
                <option value="OTA">OTA</option>
                <option value="UNDECIDED">Exploring All Entries</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="prof-service" className="block text-xs font-medium text-slate-300">
                Preferred Service
              </label>
              <select
                id="prof-service"
                value={preferredService}
                onChange={(e) => setPreferredService(e.target.value as PreferredService)}
                className="w-full bg-[#101B2D] border border-slate-700 rounded px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="Any">Any Armed Force</option>
                <option value="Army">Indian Army</option>
                <option value="Navy">Indian Navy</option>
                <option value="Air Force">Indian Air Force</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="prof-gender" className="block text-xs font-medium text-slate-300">
                Gender
              </label>
              <select
                id="prof-gender"
                value={elig.gender}
                onChange={(e) => setElig({ ...elig, gender: e.target.value as 'male' | 'female' })}
                className="w-full bg-[#101B2D] border border-slate-700 rounded px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="prof-marital" className="block text-xs font-medium text-slate-300">
                Marital Status
              </label>
              <select
                id="prof-marital"
                value={elig.maritalStatus}
                onChange={(e) =>
                  setElig({ ...elig, maritalStatus: e.target.value as 'unmarried' | 'married' })
                }
                className="w-full bg-[#101B2D] border border-slate-700 rounded px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="unmarried">Unmarried</option>
                <option value="married">Married</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="prof-edu" className="block text-xs font-medium text-slate-300">
                Education Level
              </label>
              <select
                id="prof-edu"
                value={elig.education}
                onChange={(e) => {
                  const edu = e.target.value as EducationLevel;
                  setElig({
                    ...elig,
                    education: edu,
                    expectedGradYear: getSuggestedGradYear(edu),
                  });
                }}
                className="w-full bg-[#101B2D] border border-slate-700 rounded px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
              >
                {EDUCATION_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="prof-grad" className="block text-xs font-medium text-slate-300">
                Expected Graduation Year
              </label>
              <select
                id="prof-grad"
                value={elig.expectedGradYear}
                onChange={(e) =>
                  setElig({ ...elig, expectedGradYear: Number(e.target.value) })
                }
                className="w-full bg-[#101B2D] border border-slate-700 rounded px-3.5 py-2 text-sm font-mono text-white focus:outline-none focus:border-[#D4AF37]"
              >
                {[2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033].map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex items-center justify-between bg-[#101B2D] border border-slate-800 rounded px-4 py-3 cursor-pointer">
              <span className="text-xs font-medium text-slate-200">
                10+2 Physics &amp; Mathematics
              </span>
              <input
                type="checkbox"
                checked={elig.hasPhysicsMaths102}
                onChange={(e) => setElig({ ...elig, hasPhysicsMaths102: e.target.checked })}
                className="w-4 h-4 accent-[#D4AF37]"
              />
            </label>
            <label className="flex items-center justify-between bg-[#101B2D] border border-slate-800 rounded px-4 py-3 cursor-pointer">
              <span className="text-xs font-medium text-slate-200">
                Valid DGCA Commercial Pilot Licence
              </span>
              <input
                type="checkbox"
                checked={elig.hasDgcaCpl}
                onChange={(e) => setElig({ ...elig, hasDgcaCpl: e.target.checked })}
                className="w-4 h-4 accent-[#D4AF37]"
              />
            </label>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800">
            {savedNotice ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#34D399]">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>
                  Dossier updated{user ? ' and synced to Firestore' : ' locally'}.
                </span>
              </span>
            ) : (
              <span className="text-xs text-slate-400">
                Eligibility Calculator and Dashboard automatically read from this dossier.
              </span>
            )}
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] text-xs font-semibold rounded transition-colors cursor-pointer disabled:opacity-50"
            >
              <Save className="w-4 h-4" aria-hidden="true" />
              <span>{saving ? 'Saving Dossier...' : 'Save Aspirant Dossier'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
