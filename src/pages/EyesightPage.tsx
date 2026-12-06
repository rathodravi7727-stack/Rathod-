import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { EYESIGHT_STANDARDS } from '../data/medicalFitnessData';

interface EyesightPageProps {
  onNavigate: (pageId: string) => void;
}

export const EyesightPage: React.FC<EyesightPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageHeader
        category="Medical & Physical"
        title="Visual & Eyesight Standards"
        description="Complete branch-by-branch table covering uncorrected & corrected acuity, myopia/hypermetropia diopter caps, colour perception grades, and LASIK regulations."
        meta={['Ophthalmology SMB', 'CP-I · CP-II · CP-III']}
        action={
          <a
            href="/medical.html"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('medical');
            }}
            className="inline-flex items-center px-4 py-2 border border-slate-700 text-xs font-medium text-slate-200 rounded hover:border-slate-500"
          >
            ← Back to Medical Hub
          </a>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="bg-[#0A121F] border border-slate-800 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-[#101B2D]/70 text-xs text-slate-300">
                  <th className="py-3.5 px-4 font-semibold">Service / Entry Branch</th>
                  <th className="py-3.5 px-4 font-semibold">Uncorrected Acuity</th>
                  <th className="py-3.5 px-4 font-semibold">Corrected Acuity</th>
                  <th className="py-3.5 px-4 font-semibold">Myopia Limit</th>
                  <th className="py-3.5 px-4 font-semibold">Hypermetropia</th>
                  <th className="py-3.5 px-4 font-semibold">Colour Vision</th>
                  <th className="py-3.5 px-4 font-semibold">LASIK / PRK Rules</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {EYESIGHT_STANDARDS.map((row) => (
                  <tr key={row.branch} className="hover:bg-[#101B2D]/40">
                    <td className="py-4 px-4 font-semibold text-white">{row.branch}</td>
                    <td className="py-4 px-4 font-mono text-xs tabular-nums text-slate-300">
                      {row.uncorrectedAcuity}
                    </td>
                    <td className="py-4 px-4 font-mono text-xs tabular-nums text-[#34D399]">
                      {row.correctedAcuity}
                    </td>
                    <td className="py-4 px-4 font-mono text-xs tabular-nums text-[#D4AF37]">
                      {row.myopiaLimit}
                    </td>
                    <td className="py-4 px-4 font-mono text-xs tabular-nums text-slate-300">
                      {row.hypermetropiaLimit}
                    </td>
                    <td className="py-4 px-4 text-xs text-slate-200">{row.colourVision}</td>
                    <td className="py-4 px-4 text-xs text-slate-300 max-w-xs leading-relaxed">
                      {row.lasikRule}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-5 space-y-2">
            <h2 className="text-lg font-display font-bold text-white">CP-I (Highest Grade)</h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Perfect Ishihara colour plate recognition plus Martin Lantern test. Mandatory for IAF
              Flying, Navy Executive, and NDA Air Force/Naval wings.
            </p>
          </div>
          <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-5 space-y-2">
            <h2 className="text-lg font-display font-bold text-white">CP-II &amp; CP-III</h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              CP-II/CP-III tolerate mild red-green anomalies detected on Ishihara when primary
              signal colours are identified on Lantern testing; accepted for select Army &amp; Ground Duty branches.
            </p>
          </div>
          <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-5 space-y-2">
            <h2 className="text-lg font-display font-bold text-white">LASIK Caution for NDA</h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Keratorefractive surgery (LASIK/PRK/SMILE) performed under age 20 is NOT accepted for
              NDA entry. Wait until after age 20 if pursuing graduate entries.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
