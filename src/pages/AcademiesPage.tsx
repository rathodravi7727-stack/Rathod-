import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { ACADEMIES_DATA } from '../data/examsData';
import { SITE_IMAGES } from '../data/images';

export const AcademiesPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        category="Updates & Academies"
        title="Academy & Training Guides"
        description="What happens after SSB recommendation and medical merit: training terms, degrees awarded, cadet stipends, and commissioning ranks across India's five officer academies."
        meta={['NDA · IMA · OTA · INA · AFA', 'Pre-Commission Training']}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="bg-[#0A121F] border border-slate-800 rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 h-56 lg:h-auto">
            <SafeImage
              src={SITE_IMAGES.academyNdaQuadrangle}
              alt="Red sandstone quadrangle at National Defence Academy Khadakwasla"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-3 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
              From Merit List to Commissioning
            </p>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
              Life Inside Pre-Commission Academies
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Every officer academy transforms civilian youth into commissioned leaders through
              structured physical PT, tactical field camps, academic rigour, drill, and squadron
              honour codes. During final-year pre-commission training, cadets draw a fixed stipend
              of ₹56,100 per month before commissioning at Level 10 pay matrix.
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {ACADEMIES_DATA.map((acad) => (
            <div
              key={acad.id}
              className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <p className="text-xs font-mono text-[#D4AF37]">
                    {acad.code} · {acad.location}
                  </p>
                  <h3 className="text-2xl font-display font-bold text-white">{acad.name}</h3>
                </div>
                <span className="text-xs font-mono tabular-nums text-[#34D399]">
                  Duration: {acad.duration}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-300 border-y border-slate-800/80 py-3">
                <div>
                  <span className="text-slate-400 block">Entry Routes</span>
                  <strong className="text-white">{acad.entryRoutes}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block">Degree / Qualification</span>
                  <strong className="text-white">{acad.degreeAwarded}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block">Stipend &amp; Commissioning</span>
                  <strong className="text-[#D4AF37]">{acad.stipendAndRank}</strong>
                </div>
              </div>

              <ul className="space-y-1.5 text-sm text-slate-300">
                {acad.trainingStructure.map((line, i) => (
                  <li key={i}>• {line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
