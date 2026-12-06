import React, { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';

interface RuleRow {
  entry: string;
  degreeRule: string;
  pcm102: string;
  finalYearAllowed: string;
  percentageRule: string;
  maritalRule: string;
  pageId: string;
}

const ELIGIBILITY_RULES: RuleRow[] = [
  {
    entry: 'NDA (Army Wing)',
    degreeRule: '10+2 / Class 12 Pass or Appearing (Any Stream)',
    pcm102: 'Not required',
    finalYearAllowed: 'Yes (Class 12 appearing)',
    percentageRule: 'Pass in 10+2 (No minimum %)',
    maritalRule: 'Unmarried (Male & Female)',
    pageId: 'nda',
  },
  {
    entry: 'NDA (Air Force & Naval Wings)',
    degreeRule: '10+2 / Class 12 Pass or Appearing (Science PCM)',
    pcm102: 'Mandatory (Physics, Chem & Maths)',
    finalYearAllowed: 'Yes (Class 12 appearing)',
    percentageRule: 'Pass in 10+2 (No minimum %)',
    maritalRule: 'Unmarried (Male & Female)',
    pageId: 'nda',
  },
  {
    entry: 'CDS — IMA (Army PC)',
    degreeRule: 'Any Recognised University Degree',
    pcm102: 'Not required',
    finalYearAllowed: 'Yes (proof before course start)',
    percentageRule: 'No % bar in UPSC CDS',
    maritalRule: 'Unmarried Male only',
    pageId: 'cds',
  },
  {
    entry: 'CDS — INA (Navy PC)',
    degreeRule: 'Degree in Engineering (B.E. / B.Tech)',
    pcm102: 'Mandatory (via Engineering entry)',
    finalYearAllowed: 'Yes (proof before course start)',
    percentageRule: 'No % bar in UPSC CDS',
    maritalRule: 'Unmarried Male only',
    pageId: 'cds',
  },
  {
    entry: 'CDS — AFA (Air Force PC)',
    degreeRule: 'Any Degree (with 10+2 PCM) OR B.E./B.Tech',
    pcm102: 'Mandatory unless B.Tech',
    finalYearAllowed: 'Yes (proof before course start)',
    percentageRule: 'No % bar in UPSC CDS',
    maritalRule: 'Unmarried Male only',
    pageId: 'cds',
  },
  {
    entry: 'CDS — OTA (Army SSC)',
    degreeRule: 'Any Recognised University Degree (Non-Tech)',
    pcm102: 'Not required',
    finalYearAllowed: 'Yes (proof before course start)',
    percentageRule: 'No % bar in UPSC CDS',
    maritalRule: 'Unmarried (Men & Women)',
    pageId: 'ota',
  },
  {
    entry: 'AFCAT — Flying Branch',
    degreeRule: 'Graduation (3-yr) or B.E./B.Tech (4-yr)',
    pcm102: 'Mandatory (50% each in Physics & Maths)',
    finalYearAllowed: 'Yes (no active backlogs at reporting)',
    percentageRule: '60% aggregate in Graduation',
    maritalRule: 'Unmarried (Men & Women)',
    pageId: 'afcat',
  },
  {
    entry: 'AFCAT — Ground Duty (Technical)',
    degreeRule: '4-Year B.E./B.Tech in Aeronautical/Electronics/Mech',
    pcm102: 'Mandatory (50% each in Physics & Maths)',
    finalYearAllowed: 'Yes (no active backlogs at reporting)',
    percentageRule: '60% aggregate in Engineering',
    maritalRule: 'Unmarried if < 25 yrs',
    pageId: 'afcat',
  },
  {
    entry: 'AFCAT — Ground Duty (Non-Technical)',
    degreeRule: 'Any 3-Year Graduation (Admin / Logistics / Accounts / Ed)',
    pcm102: 'Not required',
    finalYearAllowed: 'Yes (no active backlogs at reporting)',
    percentageRule: '60% aggregate in Graduation',
    maritalRule: 'Unmarried if < 25 yrs',
    pageId: 'afcat',
  },
];

interface EligibilityCheckerPageProps {
  onNavigate: (pageId: string) => void;
}

export const EligibilityCheckerPage: React.FC<EligibilityCheckerPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<'ALL' | 'NO_PCM' | 'WOMEN' | 'FINAL_YEAR'>('ALL');

  const rows = ELIGIBILITY_RULES.filter((r) => {
    if (filter === 'NO_PCM') return r.pcm102 === 'Not required';
    if (filter === 'WOMEN') return !r.maritalRule.includes('Male only');
    return true;
  });

  return (
    <div>
      <PageHeader
        category="Discovery & Eligibility"
        title="Degree & Subject Eligibility Checker"
        description="Reference every qualification rule, 10+2 Physics & Mathematics requirement, percentage norm, and final-year appearing condition before filling out exam forms."
        meta={['9 Entry Matrix', 'UPSC & IAF Norms']}
        action={
          <a
            href="/age-eligibility.html"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('age-eligibility');
            }}
            className="inline-flex items-center px-4 py-2.5 bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] text-xs font-semibold rounded transition-colors whitespace-nowrap"
          >
            Run Chronological Age Calculator →
          </a>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'ALL', label: 'All Officer Entries' },
            { id: 'NO_PCM', label: 'Non-PCM / Any Stream' },
            { id: 'WOMEN', label: 'Women Eligible Entries' },
            { id: 'FINAL_YEAR', label: 'Final-Year Appearing Eligible' },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilter(btn.id as typeof filter)}
              className={`px-3.5 py-2 text-xs font-semibold rounded border transition-colors cursor-pointer ${
                filter === btn.id
                  ? 'bg-[#D4AF37] text-[#060B14] border-[#D4AF37]'
                  : 'bg-[#0A121F] text-slate-300 border-slate-800 hover:border-slate-600'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="bg-[#0A121F] border border-slate-800 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-[#101B2D]/70 text-xs text-slate-300">
                  <th className="py-3.5 px-4 font-semibold">Officer Entry</th>
                  <th className="py-3.5 px-4 font-semibold">Degree / School Requirement</th>
                  <th className="py-3.5 px-4 font-semibold">10+2 Physics &amp; Maths</th>
                  <th className="py-3.5 px-4 font-semibold">Final Year</th>
                  <th className="py-3.5 px-4 font-semibold">Marks Norm</th>
                  <th className="py-3.5 px-4 font-semibold">Gender &amp; Marital</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {rows.map((row) => (
                  <tr key={row.entry} className="hover:bg-[#101B2D]/40">
                    <td className="py-3.5 px-4 font-semibold text-white whitespace-nowrap">
                      <a
                        href={`/${row.pageId}.html`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(row.pageId);
                        }}
                        className="hover:text-[#D4AF37] transition-colors"
                      >
                        {row.entry}
                      </a>
                    </td>
                    <td className="py-3.5 px-4 text-slate-300">{row.degreeRule}</td>
                    <td className="py-3.5 px-4">
                      {row.pcm102 === 'Not required' ? (
                        <span className="inline-flex items-center gap-1 text-xs text-[#34D399]">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Not required</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs text-[#D4AF37]">
                          <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{row.pcm102}</span>
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-300">{row.finalYearAllowed}</td>
                    <td className="py-3.5 px-4 text-xs text-slate-300">{row.percentageRule}</td>
                    <td className="py-3.5 px-4 text-xs text-slate-300">{row.maritalRule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
