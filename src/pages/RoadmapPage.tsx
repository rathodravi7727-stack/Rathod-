import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { STUDY_ROADMAP_PHASES } from '../data/examsData';

interface RoadmapPageProps {
  onNavigate: (pageId: string) => void;
}

export const RoadmapPage: React.FC<RoadmapPageProps> = ({ onNavigate }) => {
  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <div>
      <PageHeader
        category="Study & Assessment"
        title="Beginner Study Roadmap (16 Weeks)"
        description="A disciplined four-phase sequence that integrates written NCERT fundamentals, PYQ mastery, physical conditioning, and SSB psychology from week one."
        meta={['4 Phases', '16-Week Blueprint']}
        action={
          <a
            href="/planner.html"
            onClick={(e) => go(e, 'planner')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] text-xs font-semibold rounded transition-colors whitespace-nowrap"
          >
            <span>Open Daily Study Planner</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {STUDY_ROADMAP_PHASES.map((phase) => (
            <div
              key={phase.phase}
              className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4"
            >
              <div className="space-y-1">
                <p className="text-xs font-mono font-semibold text-[#D4AF37]">{phase.phase}</p>
                <h2 className="text-2xl font-display font-bold text-white">{phase.title}</h2>
                <p className="text-sm text-slate-400">{phase.focus}</p>
              </div>
              <ul className="space-y-2.5 pt-2 border-t border-slate-800/80 text-sm text-slate-300">
                {phase.actions.map((act, i) => (
                  <li key={i} className="leading-relaxed">
                    <span className="font-mono text-xs text-[#34D399] mr-2">
                      {String(i + 1).padStart(2, '0')}.
                    </span>
                    {act}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-xl font-display font-bold text-white">
              Ready to lock Phase 1 today?
            </h3>
            <p className="text-sm text-slate-400">
              Start by verifying your exact target cycle in the Age Calculator, then solve 10 diagnostic PYQs.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="/age-eligibility.html"
              onClick={(e) => go(e, 'age-eligibility')}
              className="px-4 py-2 bg-[#101B2D] hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-white rounded"
            >
              Age Calculator
            </a>
            <a
              href="/pyq.html"
              onClick={(e) => go(e, 'pyq')}
              className="px-4 py-2 bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] text-xs font-semibold rounded"
            >
              Solve PYQs
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
