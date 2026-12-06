import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PYQ_BANK } from '../data/practiceData';
import { useAuth } from '../contexts/AuthContext';

export const PyqPage: React.FC = () => {
  const { updateProgress, progress } = useAuth();
  const [examFilter, setExamFilter] = useState<'ALL' | 'NDA' | 'CDS' | 'AFCAT' | 'OTA'>('ALL');
  const [yearFilter, setYearFilter] = useState<'ALL' | 2024 | 2023>('ALL');
  const [subjectFilter, setSubjectFilter] = useState<'ALL' | 'Maths' | 'English' | 'GK' | 'Reasoning'>('ALL');
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const filtered = useMemo(() => {
    return PYQ_BANK.filter((q) => {
      if (examFilter !== 'ALL' && q.exam !== examFilter) return false;
      if (yearFilter !== 'ALL' && q.year !== yearFilter) return false;
      if (subjectFilter !== 'ALL' && q.subject !== subjectFilter) return false;
      return true;
    });
  }, [examFilter, yearFilter, subjectFilter]);

  const handleSelectOption = (questionId: string, optionIdx: number, correctIdx: number) => {
    if (answers[questionId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
    const isCorrect = optionIdx === correctIdx;
    updateProgress((prev) => ({
      ...prev,
      pyqAttempted: prev.pyqAttempted + 1,
      pyqCorrect: prev.pyqCorrect + (isCorrect ? 1 : 0),
    }));
  };

  const sessionAttempted = Object.keys(answers).length;
  const sessionCorrect = PYQ_BANK.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <div>
      <PageHeader
        category="Study & Assessment"
        title="Previous Year Questions (PYQ) Bank"
        description="Filter authentic UPSC NDA, CDS, OTA, and IAF AFCAT questions by year and subject with instant answer verification and concise explanations."
        meta={[
          `${filtered.length} Questions Shown`,
          `Lifetime Accuracy: ${
            progress.pyqAttempted > 0
              ? Math.round((progress.pyqCorrect / progress.pyqAttempted) * 100)
              : 0
          }%`,
        ]}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        {/* Filter Controls */}
        <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="pyq-exam" className="block text-xs font-medium text-slate-300">
              Examination
            </label>
            <select
              id="pyq-exam"
              value={examFilter}
              onChange={(e) => setExamFilter(e.target.value as typeof examFilter)}
              className="w-full bg-[#101B2D] border border-slate-700 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
            >
              <option value="ALL">All Exams</option>
              <option value="NDA">NDA</option>
              <option value="CDS">CDS</option>
              <option value="AFCAT">AFCAT</option>
              <option value="OTA">OTA</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="pyq-year" className="block text-xs font-medium text-slate-300">
              Year
            </label>
            <select
              id="pyq-year"
              value={yearFilter}
              onChange={(e) =>
                setYearFilter(e.target.value === 'ALL' ? 'ALL' : (Number(e.target.value) as 2024 | 2023))
              }
              className="w-full bg-[#101B2D] border border-slate-700 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
            >
              <option value="ALL">All Years</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="pyq-subject" className="block text-xs font-medium text-slate-300">
              Subject
            </label>
            <select
              id="pyq-subject"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value as typeof subjectFilter)}
              className="w-full bg-[#101B2D] border border-slate-700 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
            >
              <option value="ALL">All Subjects</option>
              <option value="Maths">Maths</option>
              <option value="English">English</option>
              <option value="GK">General Knowledge</option>
              <option value="Reasoning">Reasoning</option>
            </select>
          </div>
        </div>

        {/* Session Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
          <span className="font-mono tabular-nums">
            Session Score: <strong className="text-[#34D399]">{sessionCorrect}</strong> /{' '}
            {sessionAttempted} attempted
          </span>
          {sessionAttempted > 0 && (
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Session Attempts</span>
            </button>
          )}
        </div>

        {/* Questions List */}
        {filtered.length === 0 ? (
          <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-8 text-center text-sm text-slate-400">
            No questions match this filter combination. Try switching Year or Subject to All.
          </div>
        ) : (
          <div className="space-y-5">
            {filtered.map((q, index) => {
              const chosen = answers[q.id];
              const isAnswered = chosen !== undefined;
              return (
                <div
                  key={q.id}
                  className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                    <span>
                      Q{index + 1} · {q.exam} {q.year} · {q.subject}
                    </span>
                    {isAnswered && (
                      <span
                        className={`inline-flex items-center gap-1 font-semibold ${
                          chosen === q.correctIndex ? 'text-[#34D399]' : 'text-rose-400'
                        }`}
                      >
                        {chosen === q.correctIndex ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Correct</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Incorrect</span>
                          </>
                        )}
                      </span>
                    )}
                  </div>

                  <p className="text-base font-medium text-white leading-relaxed">{q.question}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const isThisCorrect = optIdx === q.correctIndex;
                      const isThisChosen = optIdx === chosen;
                      let btnStyle =
                        'bg-[#101B2D] border-slate-700 text-slate-200 hover:border-[#D4AF37]';
                      if (isAnswered) {
                        if (isThisCorrect) {
                          btnStyle = 'bg-emerald-950/60 border-[#34D399] text-[#34D399] font-semibold';
                        } else if (isThisChosen) {
                          btnStyle = 'bg-rose-950/60 border-rose-500 text-rose-300';
                        } else {
                          btnStyle = 'bg-[#101B2D]/40 border-slate-800 text-slate-500';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handleSelectOption(q.id, optIdx, q.correctIndex)}
                          className={`text-left px-4 py-2.5 rounded border text-sm transition-colors ${
                            isAnswered ? 'cursor-default' : 'cursor-pointer'
                          } ${btnStyle}`}
                        >
                          <span className="font-mono text-xs mr-2 opacity-75">
                            ({String.fromCharCode(65 + optIdx)})
                          </span>
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div className="pt-3 border-t border-slate-800/80 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      <span className="font-semibold text-[#D4AF37]">Explanation: </span>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
