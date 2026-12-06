import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { KNOCK_KNEES_GUIDE } from '../data/medicalFitnessData';

interface KnockKneesPageProps {
  onNavigate: (pageId: string) => void;
}

export const KnockKneesPage: React.FC<KnockKneesPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageHeader
        category="Medical & Physical"
        title="Knock Knees (Genu Valgum) Assessment & Drills"
        description="Clinical Armed Forces medical board benchmark, home self-screening steps, and targeted hip-stabiliser strengthening exercises."
        meta={['Orthopaedic Screening', '5 cm Inter-Malleolar Rule']}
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
            Official Board Criterion
          </p>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            {KNOCK_KNEES_GUIDE.medicalCriterion}
          </p>
        </div>

        <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4">
          <h2 className="text-2xl font-display font-bold text-white">
            4-Step Home Alignment Self-Check
          </h2>
          <ol className="space-y-3 text-sm text-slate-300">
            {KNOCK_KNEES_GUIDE.selfCheckSteps.map((step, i) => (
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
            Corrective Strengthening Protocol
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {KNOCK_KNEES_GUIDE.correctiveDrills.map((drill) => (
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
          <p className="text-xs text-slate-400">
            Note: Structural bone deformities should be evaluated by a qualified orthopaedic specialist; postural/muscular valgus responds strongly to consistent glute medius conditioning over 8–12 weeks.
          </p>
        </div>
      </div>
    </div>
  );
};
