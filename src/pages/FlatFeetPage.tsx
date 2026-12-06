import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { FLAT_FEET_GUIDE } from '../data/medicalFitnessData';

interface FlatFeetPageProps {
  onNavigate: (pageId: string) => void;
}

export const FlatFeetPage: React.FC<FlatFeetPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageHeader
        category="Medical & Physical"
        title="Flat Feet (Pes Planus) Assessment & Recovery"
        description="Separate harmless flexible arches from rigid pes planus using the wet-footprint check and strengthen intrinsic plantar muscles."
        meta={['Podiatric Screening', 'Flexible vs Rigid Arch']}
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

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
            Medical Board Distinction
          </p>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            {FLAT_FEET_GUIDE.medicalCriterion}
          </p>
        </div>

        <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4">
          <h2 className="text-2xl font-display font-bold text-white">Wet-Footprint Self-Test</h2>
          <ol className="space-y-3 text-sm text-slate-300">
            {FLAT_FEET_GUIDE.wetTestSteps.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="font-mono text-xs text-[#D4AF37] pt-0.5 shrink-0">
                  {String(i + 1).padStart(2, '0')}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4">
          <h2 className="text-2xl font-display font-bold text-white">
            Intrinsic Arch Strengthening Drills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FLAT_FEET_GUIDE.correctiveDrills.map((drill) => (
              <div
                key={drill.name}
                className="bg-[#101B2D]/70 border border-slate-800 rounded p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-white">{drill.name}</h3>
                  <span className="text-xs font-mono text-[#34D399] shrink-0">{drill.reps}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{drill.purpose}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
