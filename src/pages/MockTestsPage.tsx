import React, { useEffect, useMemo, useState } from 'react';
import { Clock, Play, RotateCcw } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MOCK_TESTS, MockTestSpec } from '../data/practiceData';
import { useAuth } from '../contexts/AuthContext';

export const MockTestsPage: React.FC = () => {
  const { updateProgress, progress } = useAuth();
  const [selectedTest, setSelectedTest] = useState<MockTestSpec | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [responses, setResponses] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!selectedTest || submitted) return;
    if (secondsLeft <= 0) {
      handleSubmitTest();
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTest, submitted, secondsLeft]);

  const startTest = (test: MockTestSpec) => {
    setSelectedTest(test);
    setCurrentIdx(0);
    setResponses({});
    setSecondsLeft(test.durationMinutes * 60);
    setSubmitted(false);
  };

  const analysis = useMemo(() => {
    if (!selectedTest) return null;
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    const bySubject: Record<string, { total: number; correct: number; wrong: number }> = {};

    for (const q of selectedTest.questions) {
      if (!bySubject[q.subject]) {
        bySubject[q.subject] = { total: 0, correct: 0, wrong: 0 };
      }
      bySubject[q.subject].total += 1;

      const ans = responses[q.id];
      if (ans === undefined) {
        skipped += 1;
      } else if (ans === q.correctIndex) {
        correct += 1;
        bySubject[q.subject].correct += 1;
      } else {
        wrong += 1;
        bySubject[q.subject].wrong += 1;
      }
    }

    const rawScore =
      correct * selectedTest.marksPerCorrect - wrong * selectedTest.negativeMarks;
    const score = Number(rawScore.toFixed(2));
    const maxScore = Number(
      (selectedTest.questions.length * selectedTest.marksPerCorrect).toFixed(2)
    );
    const attempted = correct + wrong;
    const accuracyPct = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

    return { correct, wrong, skipped, score, maxScore, accuracyPct, bySubject };
  }, [selectedTest, responses]);

  const handleSubmitTest = () => {
    if (!selectedTest || submitted || !analysis) return;
    setSubmitted(true);
    updateProgress((prev) => ({
      ...prev,
      mockScores: [
        {
          id: `ms_${Date.now()}`,
          testId: selectedTest.id,
          title: selectedTest.title,
          score: analysis.score,
          maxScore: analysis.maxScore,
          accuracyPct: analysis.accuracyPct,
          date: new Date().toISOString().slice(0, 10),
        },
        ...prev.mockScores,
      ].slice(0, 30),
    }));
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(Math.max(0, secs) / 60);
    const s = Math.max(0, secs) % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (!selectedTest) {
    return (
      <div>
        <PageHeader
          category="Study & Assessment"
          title="Online Timed Mock Tests"
          description="Simulate official UPSC and AFCAT negative-marking pressure with a live question palette, countdown timer, and subject-wise score analytics."
          meta={[`${MOCK_TESTS.length} Available Mocks`, `${progress.mockScores.length} Completed`]}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MOCK_TESTS.map((test) => (
              <div
                key={test.id}
                className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="text-[#D4AF37] font-semibold">{test.exam}</span>
                    <span className="font-mono tabular-nums">{test.durationMinutes} Min</span>
                  </div>
                  <h2 className="text-xl font-display font-bold text-white">{test.title}</h2>
                  <p className="text-sm text-slate-300 leading-relaxed">{test.description}</p>
                </div>

                <div className="space-y-4 pt-3 border-t border-slate-800/80">
                  <div className="flex justify-between text-xs font-mono tabular-nums text-slate-400">
                    <span>+{test.marksPerCorrect} Correct</span>
                    <span>-{test.negativeMarks} Negative</span>
                    <span>{test.questions.length} Qs</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => startTest(test)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] text-xs font-semibold rounded transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Start Timed Mock</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {progress.mockScores.length > 0 && (
            <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4">
              <h2 className="text-xl font-display font-bold text-white">Recent Mock History</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-800 text-xs text-slate-400">
                      <th className="pb-2.5 pr-4 font-medium">Mock Test</th>
                      <th className="pb-2.5 pr-4 font-medium">Date</th>
                      <th className="pb-2.5 pr-4 font-medium">Net Score</th>
                      <th className="pb-2.5 font-medium">Accuracy</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {progress.mockScores.slice(0, 6).map((item) => (
                      <tr key={item.id}>
                        <td className="py-2.5 pr-4 text-white font-medium">{item.title}</td>
                        <td className="py-2.5 pr-4 font-mono text-xs tabular-nums text-slate-400">
                          {item.date}
                        </td>
                        <td className="py-2.5 pr-4 font-mono text-xs tabular-nums text-[#D4AF37]">
                          {item.score} / {item.maxScore}
                        </td>
                        <td className="py-2.5 font-mono text-xs tabular-nums text-[#34D399]">
                          {item.accuracyPct}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (submitted && analysis) {
    return (
      <div>
        <PageHeader
          category="Mock Test Analysis"
          title={selectedTest.title}
          description="Subject-wise score breakdown, accuracy audit, and solution review."
          meta={[
            `Score: ${analysis.score}/${analysis.maxScore}`,
            `Accuracy: ${analysis.accuracyPct}%`,
          ]}
          action={
            <button
              type="button"
              onClick={() => setSelectedTest(null)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] text-xs font-semibold rounded cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All Mock Tests</span>
            </button>
          }
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-5">
              <p className="text-xs text-slate-400">Net Score</p>
              <p className="text-3xl font-display font-bold text-[#D4AF37] tabular-nums mt-1">
                {analysis.score} / {analysis.maxScore}
              </p>
            </div>
            <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-5">
              <p className="text-xs text-slate-400">Correct</p>
              <p className="text-3xl font-display font-bold text-[#34D399] tabular-nums mt-1">
                {analysis.correct}
              </p>
            </div>
            <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-5">
              <p className="text-xs text-slate-400">Wrong (Negative Penalty)</p>
              <p className="text-3xl font-display font-bold text-rose-400 tabular-nums mt-1">
                {analysis.wrong}
              </p>
            </div>
            <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-5">
              <p className="text-xs text-slate-400">Skipped</p>
              <p className="text-3xl font-display font-bold text-slate-300 tabular-nums mt-1">
                {analysis.skipped}
              </p>
            </div>
          </div>

          <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4">
            <h2 className="text-xl font-display font-bold text-white">Subject-Wise Performance</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-xs text-slate-400">
                    <th className="pb-2.5 pr-4 font-medium">Subject</th>
                    <th className="pb-2.5 pr-4 font-medium">Total Qs</th>
                    <th className="pb-2.5 pr-4 font-medium">Correct</th>
                    <th className="pb-2.5 pr-4 font-medium">Wrong</th>
                    <th className="pb-2.5 font-medium">Net Marks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {Object.entries(analysis.bySubject).map(([subj, stat]) => {
                    const subjNet = Number(
                      (
                        stat.correct * selectedTest.marksPerCorrect -
                        stat.wrong * selectedTest.negativeMarks
                      ).toFixed(2)
                    );
                    return (
                      <tr key={subj}>
                        <td className="py-3 pr-4 font-semibold text-white">{subj}</td>
                        <td className="py-3 pr-4 font-mono text-xs tabular-nums text-slate-300">
                          {stat.total}
                        </td>
                        <td className="py-3 pr-4 font-mono text-xs tabular-nums text-[#34D399]">
                          {stat.correct}
                        </td>
                        <td className="py-3 pr-4 font-mono text-xs tabular-nums text-rose-400">
                          {stat.wrong}
                        </td>
                        <td className="py-3 font-mono text-xs tabular-nums text-[#D4AF37]">
                          {subjNet}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-display font-bold text-white">Solution Review</h2>
            {selectedTest.questions.map((q, idx) => {
              const userAns = responses[q.id];
              return (
                <div
                  key={q.id}
                  className="bg-[#0A121F] border border-slate-800 rounded-lg p-5 space-y-2"
                >
                  <p className="text-xs text-slate-400">
                    Q{idx + 1} · {q.subject}
                  </p>
                  <p className="text-sm font-medium text-white">{q.question}</p>
                  <p className="text-xs text-[#34D399]">
                    Correct Answer: {q.options[q.correctIndex]}
                    {userAns !== undefined && userAns !== q.correctIndex && (
                      <span className="text-rose-400 ml-3">
                        Your Choice: {q.options[userAns]}
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-slate-300">{q.explanation}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const currentQ = selectedTest.questions[currentIdx];
  const selectedOpt = responses[currentQ.id];

  return (
    <div>
      <PageHeader
        category="Active Examination Session"
        title={selectedTest.title}
        description={`Marking: +${selectedTest.marksPerCorrect} per correct answer, -${selectedTest.negativeMarks} per wrong answer.`}
        action={
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#101B2D] border border-slate-700 rounded text-sm font-mono tabular-nums text-[#D4AF37]">
              <Clock className="w-4 h-4" aria-hidden="true" />
              <span>{formatTimer(secondsLeft)}</span>
            </div>
            <button
              type="button"
              onClick={handleSubmitTest}
              className="px-4 py-2 bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] text-xs font-semibold rounded cursor-pointer"
            >
              Submit Test
            </button>
          </div>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Active Question */}
        <div className="lg:col-span-8 bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono tabular-nums">
              Question {currentIdx + 1} of {selectedTest.questions.length}
            </span>
            <span className="text-[#D4AF37]">{currentQ.subject}</span>
          </div>

          <h2 className="text-lg sm:text-xl font-medium text-white leading-relaxed">
            {currentQ.question}
          </h2>

          <div className="space-y-3">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOpt === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    setResponses((prev) => ({ ...prev, [currentQ.id]: idx }))
                  }
                  className={`w-full text-left px-4 py-3 rounded border text-sm transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-white font-semibold'
                      : 'bg-[#101B2D] border-slate-700 text-slate-200 hover:border-slate-500'
                  }`}
                >
                  <span className="font-mono text-xs mr-2 text-[#D4AF37]">
                    ({String.fromCharCode(65 + idx)})
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="px-4 py-2 border border-slate-700 text-xs font-medium text-slate-200 rounded disabled:opacity-40 cursor-pointer"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() =>
                setResponses((prev) => {
                  const copy = { ...prev };
                  delete copy[currentQ.id];
                  return copy;
                })
              }
              className="text-xs text-slate-400 hover:text-white cursor-pointer"
            >
              Clear Response
            </button>
            {currentIdx < selectedTest.questions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setCurrentIdx((i) => Math.min(selectedTest.questions.length - 1, i + 1))
                }
                className="px-4 py-2 bg-[#101B2D] hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-white rounded cursor-pointer"
              >
                Next Question
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmitTest}
                className="px-4 py-2 bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] text-xs font-semibold rounded cursor-pointer"
              >
                Finish &amp; Score
              </button>
            )}
          </div>
        </div>

        {/* Question Palette */}
        <div className="lg:col-span-4 bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4">
          <h3 className="text-lg font-display font-bold text-white">Question Palette</h3>
          <div className="grid grid-cols-5 gap-2">
            {selectedTest.questions.map((q, idx) => {
              const isCurrent = idx === currentIdx;
              const isAnswered = responses[q.id] !== undefined;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`py-2 rounded text-xs font-mono tabular-nums border cursor-pointer transition-colors ${
                    isCurrent
                      ? 'border-[#D4AF37] bg-[#D4AF37] text-[#060B14] font-bold'
                      : isAnswered
                      ? 'border-[#34D399]/60 bg-emerald-950/60 text-[#34D399]'
                      : 'border-slate-700 bg-[#101B2D] text-slate-300'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div className="pt-3 border-t border-slate-800 text-xs text-slate-400 space-y-1 font-mono tabular-nums">
            <p>Answered: {Object.keys(responses).length}</p>
            <p>Unanswered: {selectedTest.questions.length - Object.keys(responses).length}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
