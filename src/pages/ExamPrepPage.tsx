import React from 'react';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { EXAMS_DATA, ExamId } from '../data/examsData';

interface ExamPrepPageProps {
  examId: ExamId;
  onNavigate: (pageId: string) => void;
}

export const ExamPrepPage: React.FC<ExamPrepPageProps> = ({ examId, onNavigate }) => {
  const exam = EXAMS_DATA[examId];

  return (
    <div>
      <PageHeader
        category="Written Examinations"
        title={exam.fullName}
        description={exam.tagline}
        meta={[exam.conductingBody, exam.frequency]}
        action={
          <div className="flex flex-wrap gap-2">
            <a
              href="/pyq.html"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('pyq');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] text-xs font-semibold rounded transition-colors whitespace-nowrap"
            >
              <span>Practice {exam.shortName} PYQs</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href="/mock-tests.html"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('mock-tests');
              }}
              className="inline-flex items-center px-4 py-2.5 border border-slate-700 hover:border-slate-500 text-slate-200 text-xs font-medium rounded transition-colors whitespace-nowrap"
            >
              Take Mock Test
            </a>
          </div>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Key Parameters Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-5 space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
              Age Bracket
            </p>
            <p className="text-sm text-slate-200 leading-relaxed">{exam.ageRule}</p>
          </div>
          <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-5 space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
              Education Rule
            </p>
            <p className="text-sm text-slate-200 leading-relaxed">{exam.educationRule}</p>
          </div>
          <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-5 space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
              SSB &amp; Selection Stage
            </p>
            <p className="text-sm text-slate-200 leading-relaxed">{exam.ssbMarks}</p>
          </div>
          <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-5 space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
              Commissioning Academies
            </p>
            <ul className="text-sm text-slate-200 space-y-1">
              {exam.academies.map((a) => (
                <li key={a}>• {a}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Written Papers Table */}
        <section className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4">
          <h2 className="text-2xl font-display font-bold text-white">
            Written Examination Pattern &amp; Marking Scheme
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-xs text-slate-400">
                  <th className="pb-3 pr-4 font-medium">Paper</th>
                  <th className="pb-3 pr-4 font-medium">Duration</th>
                  <th className="pb-3 pr-4 font-medium">Questions</th>
                  <th className="pb-3 pr-4 font-medium">Max Marks</th>
                  <th className="pb-3 pr-4 font-medium">Negative Marking</th>
                  <th className="pb-3 font-medium">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {exam.papers.map((p) => (
                  <tr key={p.paperName}>
                    <td className="py-3.5 pr-4 font-semibold text-white">{p.paperName}</td>
                    <td className="py-3.5 pr-4 font-mono text-xs tabular-nums text-slate-300">
                      {p.duration}
                    </td>
                    <td className="py-3.5 pr-4 font-mono text-xs tabular-nums text-slate-300">
                      {p.questions}
                    </td>
                    <td className="py-3.5 pr-4 font-mono text-xs tabular-nums text-[#D4AF37]">
                      {p.maxMarks}
                    </td>
                    <td className="py-3.5 pr-4 font-mono text-xs tabular-nums text-rose-300">
                      {p.negativeMarking}
                    </td>
                    <td className="py-3.5 text-xs text-slate-300">{p.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Strategic Highlights */}
        <section className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4">
          <h2 className="text-2xl font-display font-bold text-white">Key Exam Briefings</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-300">
            {exam.highlights.map((item, idx) => (
              <li
                key={idx}
                className="bg-[#101B2D]/60 border border-slate-800/80 rounded p-4 leading-relaxed"
              >
                <span className="font-mono text-xs text-[#D4AF37] mr-2">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Syllabus Weightage Groups */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-display font-bold text-white">
              Syllabus Architecture &amp; Weightage
            </h2>
            <a
              href="/syllabus.html"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('syllabus');
              }}
              className="text-xs font-semibold text-[#D4AF37] hover:text-[#E5C158]"
            >
              Open Interactive Syllabus Tracker →
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {exam.syllabusGroups.map((group) => (
              <div
                key={group.subject}
                className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4"
              >
                <h3 className="text-lg font-display font-bold text-white">{group.subject}</h3>
                <div className="divide-y divide-slate-800/70">
                  {group.topics.map((topic) => (
                    <div key={topic.id} className="py-3 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-medium text-white">{topic.title}</p>
                        <span
                          className={`text-xs font-mono shrink-0 ${
                            topic.weightage === 'High'
                              ? 'text-[#34D399]'
                              : topic.weightage === 'Medium'
                              ? 'text-[#D4AF37]'
                              : 'text-slate-400'
                          }`}
                        >
                          {topic.weightage} Priority
                        </span>
                      </div>
                      <p className="text-xs text-slate-400">{topic.subtopics.join(' · ')}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Previous Cutoffs + Official Source */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4">
            <h2 className="text-2xl font-display font-bold text-white">
              Historical Cutoff Benchmarks
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-xs text-slate-400">
                    <th className="pb-3 pr-4 font-medium">Exam Cycle</th>
                    <th className="pb-3 pr-4 font-medium">Written Cutoff</th>
                    <th className="pb-3 pr-4 font-medium">Final Merit Cutoff</th>
                    <th className="pb-3 font-medium">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {exam.cutoffs.map((c) => (
                    <tr key={c.cycle}>
                      <td className="py-3 pr-4 font-semibold text-white">{c.cycle}</td>
                      <td className="py-3 pr-4 font-mono text-xs tabular-nums text-[#D4AF37]">
                        {c.writtenCutoff}
                      </td>
                      <td className="py-3 pr-4 font-mono text-xs tabular-nums text-[#34D399]">
                        {c.finalCutoff}
                      </td>
                      <td className="py-3 text-xs text-slate-400">{c.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4">
            <h2 className="text-xl font-display font-bold text-white">Official Authority</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Always download and verify the latest notification PDF directly from the conducting
              authority before applying.
            </p>
            <a
              href={exam.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#101B2D] hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-[#D4AF37] rounded transition-colors"
            >
              <span>{exam.officialLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
