import React, { useMemo, useState } from 'react';
import { AlertCircle, Calendar, CheckCircle2, Info, XCircle } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  DEFAULT_ELIGIBILITY_INPUT,
  EDUCATION_OPTIONS,
  EducationLevel,
  EligibilityInput,
  evaluateEligibility,
  ExamFamily,
  getSuggestedGradYear,
} from '../data/eligibilityEngine';
import { useAuth } from '../contexts/AuthContext';

interface AgeEligibilityPageProps {
  onNavigate: (pageId: string) => void;
}

export const AgeEligibilityPage: React.FC<AgeEligibilityPageProps> = ({ onNavigate }) => {
  const { eligibilityInput, updateEligibility } = useAuth();
  const [activeTab, setActiveTab] = useState<'ALL' | ExamFamily>('ALL');

  const handleFieldChange = <K extends keyof EligibilityInput>(
    key: K,
    value: EligibilityInput[K]
  ) => {
    const next: EligibilityInput = { ...eligibilityInput, [key]: value };
    if (key === 'education') {
      next.expectedGradYear = getSuggestedGradYear(value as EducationLevel);
    }
    updateEligibility(next);
  };

  const result = useMemo(() => evaluateEligibility(eligibilityInput), [eligibilityInput]);

  const filteredEvaluations = useMemo(() => {
    if (activeTab === 'ALL') return result.entryEvaluations;
    return result.entryEvaluations.filter((e) => e.examFamily === activeTab);
  }, [result.entryEvaluations, activeTab]);

  const filteredAttempts = useMemo(() => {
    if (activeTab === 'ALL') return result.chronologicalAttempts;
    return result.chronologicalAttempts.filter((a) => a.examFamily === activeTab);
  }, [result.chronologicalAttempts, activeTab]);

  return (
    <div>
      <PageHeader
        category="Discovery & Eligibility"
        title="Age & Eligibility Calculator"
        description="Compute every NDA, CDS, and AFCAT attempt you qualify for chronologically through 2032 using simple Date of Birth, gender, marital status, and education milestones."
        meta={['2027 – 2032 Cycles', 'Live Recalculation']}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Simple Inputs Panel */}
          <div className="lg:col-span-4 bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-display font-bold text-white">Aspirant Parameters</h2>
              <button
                type="button"
                onClick={() => updateEligibility(DEFAULT_ELIGIBILITY_INPUT)}
                className="text-xs text-slate-400 hover:text-[#D4AF37] cursor-pointer"
              >
                Reset Sample
              </button>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="elig-dob" className="text-xs font-medium text-slate-300">
                  Date of Birth
                </label>
                {eligibilityInput.dob && (
                  <button
                    type="button"
                    onClick={() => handleFieldChange('dob', '')}
                    className="text-xs text-slate-400 hover:text-white cursor-pointer"
                  >
                    Clear DOB
                  </button>
                )}
              </div>
              <input
                id="elig-dob"
                type="date"
                value={eligibilityInput.dob}
                onChange={(e) => handleFieldChange('dob', e.target.value)}
                className="w-full bg-[#101B2D] border border-slate-700 rounded px-3 py-2 text-sm font-mono tabular-nums text-white focus:outline-none focus:border-[#D4AF37]"
              />
              <p className="text-xs text-slate-400">
                Sample default is 2005-06-15. Enter or clear your actual DOB anytime.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-slate-300">Gender</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['male', 'female'] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => handleFieldChange('gender', g)}
                      className={`py-2 px-2 rounded text-xs font-medium border transition-colors cursor-pointer ${
                        eligibilityInput.gender === g
                          ? 'bg-[#D4AF37] text-[#060B14] border-[#D4AF37] font-semibold'
                          : 'bg-[#101B2D] text-slate-300 border-slate-700'
                      }`}
                    >
                      {g === 'male' ? 'Male' : 'Female'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-slate-300">Marital Status</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['unmarried', 'married'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => handleFieldChange('maritalStatus', m)}
                      className={`py-2 px-2 rounded text-xs font-medium border transition-colors cursor-pointer ${
                        eligibilityInput.maritalStatus === m
                          ? 'bg-[#D4AF37] text-[#060B14] border-[#D4AF37] font-semibold'
                          : 'bg-[#101B2D] text-slate-300 border-slate-700'
                      }`}
                    >
                      {m === 'unmarried' ? 'Unmarried' : 'Married'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="elig-edu" className="block text-xs font-medium text-slate-300">
                Education Level
              </label>
              <select
                id="elig-edu"
                value={eligibilityInput.education}
                onChange={(e) => handleFieldChange('education', e.target.value as EducationLevel)}
                className="w-full bg-[#101B2D] border border-slate-700 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
              >
                {EDUCATION_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="elig-gradyear" className="block text-xs font-medium text-slate-300">
                Expected Graduation Year (2025 – 2033)
              </label>
              <select
                id="elig-gradyear"
                value={eligibilityInput.expectedGradYear}
                onChange={(e) => handleFieldChange('expectedGradYear', Number(e.target.value))}
                className="w-full bg-[#101B2D] border border-slate-700 rounded px-3 py-2 text-sm font-mono tabular-nums text-white focus:outline-none focus:border-[#D4AF37]"
              >
                {[2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033].map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
              <p className="text-xs text-slate-400">
                Auto-suggested from your education level; adjust manually if needed.
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              <label className="flex items-center justify-between gap-3 bg-[#101B2D] border border-slate-800 rounded px-3 py-2.5 cursor-pointer">
                <span className="text-xs font-medium text-slate-200">
                  10+2 Physics &amp; Mathematics
                </span>
                <input
                  type="checkbox"
                  checked={eligibilityInput.hasPhysicsMaths102}
                  onChange={(e) => handleFieldChange('hasPhysicsMaths102', e.target.checked)}
                  className="w-4 h-4 accent-[#D4AF37]"
                />
              </label>

              <label className="flex items-center justify-between gap-3 bg-[#101B2D] border border-slate-800 rounded px-3 py-2.5 cursor-pointer">
                <span className="text-xs font-medium text-slate-200">
                  Hold Valid DGCA CPL (Optional)
                </span>
                <input
                  type="checkbox"
                  checked={eligibilityInput.hasDgcaCpl}
                  onChange={(e) => handleFieldChange('hasDgcaCpl', e.target.checked)}
                  className="w-4 h-4 accent-[#D4AF37]"
                />
              </label>
            </div>

            <div className="border-t border-slate-800 pt-4 flex gap-2.5 text-xs text-slate-400 leading-relaxed">
              <Info className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                Informational note: AFCAT entries require 60% graduation aggregate (and 50% each in
                10+2 Physics &amp; Maths for Flying/Technical). UPSC NDA &amp; CDS have no minimum
                percentage requirement.
              </p>
            </div>
          </div>

          {/* Primary Output: Chronological Upcoming Attempts */}
          <div className="lg:col-span-8 space-y-6">
            {!result.isValidDob ? (
              <div
                role="alert"
                className="bg-[#0A121F] border border-amber-500/40 rounded-lg p-6 flex items-start gap-3"
              >
                <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <h2 className="text-lg font-display font-bold text-white">
                    Valid Date of Birth Required
                  </h2>
                  <p className="text-sm text-slate-300">{result.dobError}</p>
                </div>
              </div>
            ) : (
              <>
                <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#34D399]">
                        Chronological Attempt Timeline (2027 – 2032 Estimates)
                      </p>
                      <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mt-0.5">
                        {filteredAttempts.length} Eligible Upcoming Attempts
                      </h2>
                    </div>
                    {result.ageYearsOnRef !== null && (
                      <span className="text-xs font-mono tabular-nums text-slate-300 bg-[#101B2D] border border-slate-800 px-3 py-1.5 rounded">
                        Current Age: {result.ageYearsOnRef} yrs
                      </span>
                    )}
                  </div>

                  {/* Tabs */}
                  <div className="flex flex-wrap gap-1.5 bg-[#060B14] p-1 rounded border border-slate-800">
                    {(['ALL', 'AFCAT', 'CDS', 'NDA'] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveTab(tab)}
                        className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                          activeTab === tab
                            ? 'bg-[#D4AF37] text-[#060B14]'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {tab === 'ALL' ? 'All Entries' : tab}
                      </button>
                    ))}
                  </div>

                  {filteredAttempts.length === 0 ? (
                    <div className="py-8 text-center space-y-2 border border-dashed border-slate-800 rounded">
                      <p className="text-sm font-medium text-white">
                        No eligible attempts found in this filter through 2032.
                      </p>
                      <p className="text-xs text-slate-400">
                        Check the rule breakdown below for exact age, gender, marital status, or 10+2 PCM explanations.
                      </p>
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-800/80 border-t border-slate-800/80">
                      {filteredAttempts.map((attempt) => (
                        <div
                          key={attempt.id}
                          className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                        >
                          <div className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="w-4 h-4 text-[#34D399] shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <div>
                              <p className="text-sm sm:text-base font-semibold text-[#34D399]">
                                {attempt.label}
                              </p>
                              <p className="text-xs text-slate-400">
                                Exam: <span className="text-slate-200">{attempt.examMonth}</span>
                                {' · '}
                                Course Commences:{' '}
                                <span className="text-[#D4AF37] font-mono tabular-nums">
                                  {attempt.courseWindow}
                                </span>
                                {' · '}
                                <span>{attempt.note}</span>
                              </p>
                            </div>
                          </div>
                          <div className="text-xs font-mono tabular-nums text-slate-400 pl-6 sm:pl-0 shrink-0">
                            DOB: {attempt.dobMin} to {attempt.dobMax}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Per-Entry Rule Breakdown & Exclusion Reasons */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-display font-bold text-white">
                      Per-Entry Rule Breakdown
                    </h3>
                    <a
                      href="/eligibility-checker.html"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('eligibility-checker');
                      }}
                      className="text-xs font-medium text-[#D4AF37] hover:text-[#E5C158]"
                    >
                      Degree &amp; Subject Rules →
                    </a>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredEvaluations.map((ev) => (
                      <div
                        key={ev.entryKey}
                        className="bg-[#0A121F] border border-slate-800 rounded-lg p-5 space-y-3"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-xs text-slate-400">{ev.academy}</p>
                            <h4 className="text-lg font-display font-bold text-white">
                              {ev.title}
                            </h4>
                          </div>
                          {ev.eligible ? (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#34D399] shrink-0">
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span className="tabular-nums">{ev.eligibleAttemptsCount} Cycles</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-400 shrink-0">
                              <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Excluded</span>
                            </span>
                          )}
                        </div>

                        <ul className="space-y-1 text-xs text-slate-400">
                          {ev.ruleBreakdown.map((rule, idx) => (
                            <li key={idx}>• {rule}</li>
                          ))}
                        </ul>

                        {ev.eligible && ev.nextAttemptLabel ? (
                          <div className="pt-2 border-t border-slate-800/80 flex items-center gap-1.5 text-xs text-[#34D399]">
                            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Next Eligible: {ev.nextAttemptLabel}</span>
                          </div>
                        ) : (
                          <div className="pt-2 border-t border-slate-800/80 space-y-1">
                            {ev.exclusionReasons.map((reason, idx) => (
                              <p key={idx} className="text-xs text-rose-300">
                                Exclusion: {reason}
                              </p>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
