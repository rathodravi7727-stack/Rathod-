import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { SITE_IMAGES } from '../data/images';
import { SSB_OLQS } from '../data/practiceData';

interface SsbCentrePageProps {
  onNavigate: (pageId: string) => void;
}

const SSB_DAYS = [
  {
    day: 'Day 1 · Stage I Screening',
    title: 'OIR Test + PPDT (Picture Perception & Discussion)',
    details: [
      'Officer Intelligence Rating (OIR): Two 40–50 question verbal & non-verbal reasoning booklets.',
      'PPDT: 30-second hazy image viewing, 1-minute character box + 4-minute story writing, followed by 1-minute narration & group discussion.',
      'Only Stage I cleared candidates stay for Days 2–5.',
    ],
  },
  {
    day: 'Day 2 · Stage II Psychology',
    title: 'TAT, WAT, SRT & Self-Description',
    details: [
      'TAT (Thematic Apperception Test): 11 picture slides + 1 blank slide (4 minutes per story).',
      'WAT (Word Association Test): 60 words shown for 15 seconds each; write immediate natural sentence.',
      'SRT (Situation Reaction Test): 60 real-life situations in 30 minutes.',
      'SDT (Self-Description): 15-minute reflection from parents, teachers, friends, self & improvement goals.',
    ],
  },
  {
    day: 'Days 3–4 · GTO Ground Tasks',
    title: 'Group Discussions, Planning & Outdoor Obstacles',
    details: [
      'GD (2 topics), GPE (Group Planning Exercise on map model), PGT (Progressive Group Task), Group Obstacle Race (Snake Race).',
      'HGT, Lecturette (3-minute speech), Individual Obstacles (10 obstacles in 3 minutes), Command Task & Final Group Task.',
    ],
  },
  {
    day: 'Days 2–5 · Interview & Conference',
    title: 'Personal Interview & Final Board Conference',
    details: [
      '45–60 minute rapid-fire & biographical interview by the Interviewing Officer covering PIQ form, academics, family, defence GK & situational awareness.',
      'Day 5 Conference: All three assessors (Psychologist, GTO, IO) evaluate Manasa-Vacha-Karmana consistency before announcing results.',
    ],
  },
];

export const SsbCentrePage: React.FC<SsbCentrePageProps> = ({ onNavigate }) => {
  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <div>
      <PageHeader
        category="SSB Interview Centre"
        title="SSB 5-Day Preparation Centre"
        description="Demystify the Services Selection Board and AFSB testing architecture — Stage I Screening, Stage II Psychology, GTO Outdoor Tasks, Personal Interview, and the 15 Officer Like Qualities."
        meta={['5 Days · 3 Assessors', '15 OLQs Framework']}
        action={
          <a
            href="/ppdt.html"
            onClick={(e) => go(e, 'ppdt')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] text-xs font-semibold rounded transition-colors whitespace-nowrap"
          >
            <span>Start PPDT Drill</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Practice Lab Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { id: 'ppdt', title: 'PPDT Studio', sub: '30s view · 4m story · narration' },
            { id: 'tat', title: 'TAT Lab', sub: 'Picture apperception & OLQ depth' },
            { id: 'wat', title: 'WAT Flash Drill', sub: '15-second timed word association' },
            { id: 'srt', title: 'SRT Situations', sub: 'Practical crisis decision-making' },
          ].map((lab) => (
            <a
              key={lab.id}
              href={`/${lab.id}.html`}
              onClick={(e) => go(e, lab.id)}
              className="group bg-[#0A121F] hover:bg-[#101B2D] border border-slate-800 rounded-lg p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div>
                <h2 className="text-xl font-display font-bold text-white group-hover:text-[#D4AF37]">
                  {lab.title}
                </h2>
                <p className="text-xs text-slate-400 mt-1">{lab.sub}</p>
              </div>
              <span className="text-xs font-semibold text-[#D4AF37]">Open Practice →</span>
            </a>
          ))}
        </div>

        {/* 5-Day Breakdown + GTO Ground Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl font-display font-bold text-white">
              The 5-Day Selection Architecture
            </h2>
            {SSB_DAYS.map((item) => (
              <div
                key={item.day}
                className="bg-[#0A121F] border border-slate-800 rounded-lg p-5 space-y-2.5"
              >
                <p className="text-xs font-mono text-[#D4AF37]">{item.day}</p>
                <h3 className="text-lg font-display font-bold text-white">{item.title}</h3>
                <ul className="space-y-1.5 text-sm text-slate-300">
                  {item.details.map((d, i) => (
                    <li key={i}>• {d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0A121F] border border-slate-800 rounded-lg overflow-hidden">
              <div className="h-52">
                <SafeImage
                  src={SITE_IMAGES.ssbGtoObstacle}
                  alt="Outdoor GTO obstacle ground with wooden beams and rope wall in morning mist"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                  Assessors&apos; Golden Rule
                </p>
                <p className="text-sm text-slate-300 leading-relaxed">
                  SSB assesses <strong className="text-white">Manasa</strong> (Psychologist — what you think),{' '}
                  <strong className="text-white">Vacha</strong> (Interviewing Officer — what you say), and{' '}
                  <strong className="text-white">Karmana</strong> (GTO — what you actually do in a team).
                </p>
              </div>
            </div>

            <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4">
              <h3 className="text-xl font-display font-bold text-white">
                The 15 Officer Like Qualities (OLQs)
              </h3>
              <div className="space-y-3">
                {SSB_OLQS.map((grp) => (
                  <div key={grp.factor} className="space-y-1">
                    <p className="text-xs font-semibold text-[#D4AF37]">{grp.factor}</p>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {grp.qualities.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
