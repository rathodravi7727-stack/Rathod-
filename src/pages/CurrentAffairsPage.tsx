import React, { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { CURRENT_AFFAIRS_DATA, CurrentAffairsBrief } from '../data/examsData';

export const CurrentAffairsPage: React.FC = () => {
  const [catFilter, setCatFilter] = useState<'ALL' | CurrentAffairsBrief['category']>('ALL');

  const briefs =
    catFilter === 'ALL'
      ? CURRENT_AFFAIRS_DATA
      : CURRENT_AFFAIRS_DATA.filter((b) => b.category === catFilter);

  return (
    <div>
      <PageHeader
        category="Updates & Academies"
        title="Defence Current Affairs Briefings"
        description="High-yield strategic updates covering indigenous defence platforms, tri-service joint exercises, and geopolitics tailored for CDS, AFCAT, and SSB Lecturettes."
        meta={['Written GK + SSB GD/Lecturette']}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="flex flex-wrap gap-2">
          {(['ALL', 'Platforms & DRDO', 'Joint Exercises', 'Strategic Geopolitics'] as const).map(
            (cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCatFilter(cat)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded border cursor-pointer ${
                  catFilter === cat
                    ? 'bg-[#D4AF37] text-[#060B14] border-[#D4AF37]'
                    : 'bg-[#0A121F] text-slate-300 border-slate-800 hover:border-slate-600'
                }`}
              >
                {cat === 'ALL' ? 'All Briefings' : cat}
              </button>
            )
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {briefs.map((brief) => (
            <article
              key={brief.id}
              className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                  <span className="text-[#D4AF37] font-semibold">{brief.category}</span>
                  <span>{brief.relevance}</span>
                </div>
                <h2 className="text-xl font-display font-bold text-white">{brief.title}</h2>
              </div>

              <ul className="space-y-2 text-sm text-slate-300">
                {brief.keyFacts.map((fact, idx) => (
                  <li key={idx}>• {fact}</li>
                ))}
              </ul>

              <div className="pt-3 border-t border-slate-800/80 text-xs text-slate-300">
                <span className="font-semibold text-[#34D399]">SSB Perspective: </span>
                {brief.ssbAngle}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
