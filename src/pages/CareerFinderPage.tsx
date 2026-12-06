import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CAREER_ENTRIES } from '../data/examsData';

interface CareerFinderPageProps {
  onNavigate: (pageId: string) => void;
}

export const CareerFinderPage: React.FC<CareerFinderPageProps> = ({ onNavigate }) => {
  const [qualification, setQualification] = useState<'10+2' | 'Any Graduation' | 'B.Tech / Engineering'>('Any Graduation');
  const [hasPcm, setHasPcm] = useState(true);
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [service, setService] = useState<'All' | 'Army' | 'Navy' | 'Air Force'>('All');
  const [commission, setCommission] = useState<'All' | 'Permanent Commission' | 'Short Service Commission'>('All');

  const matches = useMemo(() => {
    return CAREER_ENTRIES.filter((entry) => {
      // Education check
      if (qualification === '10+2' && entry.minEducation !== '10+2') return false;
      if (qualification === 'Any Graduation' && entry.minEducation === 'B.Tech / Engineering') return false;

      // PCM check
      if (!hasPcm && entry.requiresPcm102) return false;

      // Gender check
      if (gender === 'female' && !entry.womenEligible) return false;

      // Service check
      if (service !== 'All' && entry.service !== service && entry.service !== 'Tri-Service') return false;

      // Commission check
      if (commission !== 'All' && entry.commission !== commission) return false;

      return true;
    });
  }, [qualification, hasPcm, gender, service, commission]);

  return (
    <div>
      <PageHeader
        category="Discovery & Eligibility"
        title="Defence Career Finder"
        description="Answer five factual criteria to isolate the exact Indian Army, Navy, and Air Force officer commissioning pathways matched to your profile."
        meta={['8 Officer Tracks', 'Army · Navy · Air Force']}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Questionnaire */}
        <div className="lg:col-span-4 bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-5">
          <h2 className="text-xl font-display font-bold text-white">Your Profile Criteria</h2>

          <div className="space-y-2">
            <label htmlFor="cf-qual" className="block text-xs font-medium text-slate-300">
              Current / Target Qualification
            </label>
            <select
              id="cf-qual"
              value={qualification}
              onChange={(e) => setQualification(e.target.value as typeof qualification)}
              className="w-full bg-[#101B2D] border border-slate-700 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
            >
              <option value="10+2">Class 12 / 10+2 Appearing or Pass</option>
              <option value="Any Graduation">Graduation (B.A. / B.Sc / B.Com / BBA)</option>
              <option value="B.Tech / Engineering">Engineering Graduation (B.E. / B.Tech)</option>
            </select>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-medium text-slate-300">Gender</span>
            <div className="grid grid-cols-2 gap-2">
              {(['male', 'female'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGender(g)}
                  className={`py-2 px-3 rounded text-xs font-medium border transition-colors cursor-pointer ${
                    gender === g
                      ? 'bg-[#D4AF37] text-[#060B14] border-[#D4AF37] font-semibold'
                      : 'bg-[#101B2D] text-slate-300 border-slate-700 hover:border-slate-500'
                  }`}
                >
                  {g === 'male' ? 'Male' : 'Female'}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="flex items-center justify-between gap-3 bg-[#101B2D] border border-slate-800 rounded px-3 py-2.5 cursor-pointer">
              <span className="text-xs font-medium text-slate-200">
                Studied Physics &amp; Maths in 10+2
              </span>
              <input
                type="checkbox"
                checked={hasPcm}
                onChange={(e) => setHasPcm(e.target.checked)}
                className="w-4 h-4 accent-[#D4AF37]"
              />
            </label>
          </div>

          <div className="space-y-2">
            <label htmlFor="cf-service" className="block text-xs font-medium text-slate-300">
              Preferred Service Branch
            </label>
            <select
              id="cf-service"
              value={service}
              onChange={(e) => setService(e.target.value as typeof service)}
              className="w-full bg-[#101B2D] border border-slate-700 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
            >
              <option value="All">All Armed Forces</option>
              <option value="Army">Indian Army</option>
              <option value="Navy">Indian Navy</option>
              <option value="Air Force">Indian Air Force</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="cf-comm" className="block text-xs font-medium text-slate-300">
              Commission Type
            </label>
            <select
              id="cf-comm"
              value={commission}
              onChange={(e) => setCommission(e.target.value as typeof commission)}
              className="w-full bg-[#101B2D] border border-slate-700 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
            >
              <option value="All">Both Permanent &amp; Short Service</option>
              <option value="Permanent Commission">Permanent Commission (PC)</option>
              <option value="Short Service Commission">Short Service Commission (SSC)</option>
            </select>
          </div>

          <div className="pt-2 border-t border-slate-800">
            <a
              href="/age-eligibility.html"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('age-eligibility');
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] text-xs font-semibold rounded transition-colors"
            >
              <span>Check Exact DOB Attempts →</span>
            </a>
          </div>
        </div>

        {/* Matched Entries */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-display font-bold text-white">
              Matched Officer Pathways ({matches.length})
            </h2>
            <span className="text-xs text-slate-400">
              {qualification} · {gender === 'male' ? 'Male' : 'Female'}
            </span>
          </div>

          {matches.length === 0 ? (
            <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-8 text-center space-y-3">
              <p className="text-base font-medium text-white">
                No officer tracks match this exact filter combination.
              </p>
              <p className="text-sm text-slate-400">
                Try switching Commission Type to &quot;Both&quot; or Service Branch to &quot;All Armed Forces&quot; (for example, Women Army candidates qualify for Short Service Commission via OTA).
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {matches.map((entry) => (
                <div
                  key={entry.id}
                  className="bg-[#0A121F] border border-slate-800 rounded-lg p-5 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span className="text-[#34D399] font-medium inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Eligible Stream
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{entry.service}</span>
                        <span aria-hidden="true">·</span>
                        <span>{entry.commission}</span>
                      </div>
                      <h3 className="text-xl font-display font-bold text-white">
                        {entry.name}
                      </h3>
                    </div>
                    <span className="text-xs font-mono tabular-nums text-[#D4AF37] shrink-0">
                      Age: {entry.ageRange}
                    </span>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">{entry.summary}</p>

                  <div className="pt-2 border-t border-slate-800/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
                    <span className="text-slate-400">
                      Selection Route: <strong className="text-slate-200">{entry.examPath}</strong>
                    </span>
                    <a
                      href={`/${entry.pageId}.html`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(entry.pageId);
                      }}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#D4AF37] hover:text-[#E5C158] whitespace-nowrap"
                    >
                      <span>View Exam Blueprint</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
