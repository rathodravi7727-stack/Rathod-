import React, { useEffect, useState } from 'react';
import { Clock, Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SsbAiFeedbackPanel } from '../components/SsbAiFeedbackPanel';
import { WAT_WORDS } from '../data/practiceData';
import { useAuth } from '../contexts/AuthContext';

export const WatPage: React.FC = () => {
  const { updateProgress } = useAuth();
  const [wordIdx, setWordIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(15);
  const [currentSentence, setCurrentSentence] = useState('');
  const [entries, setEntries] = useState<{ word: string; sentence: string }[]>([]);

  const activeWord = WAT_WORDS[wordIdx];

  const advanceWord = (saveCurrent: boolean) => {
    if (saveCurrent && currentSentence.trim()) {
      const entry = { word: activeWord, sentence: currentSentence.trim() };
      setEntries((prev) => [entry, ...prev]);
    }
    setCurrentSentence('');
    setSecondsLeft(15);
    if (wordIdx < WAT_WORDS.length - 1) {
      setWordIdx((i) => i + 1);
    } else {
      setRunning(false);
      updateProgress((prev) => ({
        ...prev,
        ssbHistory: [
          {
            id: `wat_${Date.now()}`,
            type: 'wat' as const,
            promptTitle: `WAT Drill (${entries.length + (currentSentence.trim() ? 1 : 0)} words)`,
            response: entries.map((e) => `${e.word}: ${e.sentence}`).join(' | ') || 'Completed WAT session',
            createdAt: new Date().toISOString().slice(0, 10),
          },
          ...prev.ssbHistory,
        ].slice(0, 20),
      }));
    }
  };

  useEffect(() => {
    if (!running) return;
    if (secondsLeft <= 0) {
      advanceWord(true);
      return;
    }
    const timer = window.setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, secondsLeft]);

  const handleSubmitWord = (e: React.FormEvent) => {
    e.preventDefault();
    advanceWord(true);
  };

  const resetDrill = () => {
    setRunning(false);
    setWordIdx(0);
    setSecondsLeft(15);
    setCurrentSentence('');
    setEntries([]);
  };

  const compiledBatch = entries
    .slice(0, 6)
    .map((e) => `${e.word} -> ${e.sentence}`)
    .join('\n');

  return (
    <div>
      <PageHeader
        category="SSB Interview Centre"
        title="WAT Word Association Timed Drill"
        description="React within 15 seconds per flashed word with natural, observational, non-preachy sentences — never forced moral slogans."
        meta={[`${WAT_WORDS.length} Words`, '15s Auto-Advance Timer']}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-mono tabular-nums text-slate-400">
              Word {wordIdx + 1} of {WAT_WORDS.length}
            </span>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#101B2D] border border-slate-700 rounded text-xs font-mono tabular-nums text-[#D4AF37]">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{secondsLeft}s</span>
              </span>
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] text-xs font-semibold rounded cursor-pointer"
              >
                {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{running ? 'Pause Timer' : 'Start 15s Flash'}</span>
              </button>
              <button
                type="button"
                onClick={resetDrill}
                aria-label="Restart WAT drill"
                className="p-2 border border-slate-700 text-slate-300 hover:text-white rounded cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="py-8 border-y border-slate-800 text-center">
            <p className="text-4xl sm:text-6xl font-display font-bold tracking-wider text-white">
              {activeWord}
            </p>
          </div>

          <form onSubmit={handleSubmitWord} className="flex flex-col sm:flex-row gap-3">
            <label htmlFor="wat-input" className="sr-only">
              Sentence for {activeWord}
            </label>
            <input
              id="wat-input"
              type="text"
              value={currentSentence}
              onChange={(e) => setCurrentSentence(e.target.value)}
              placeholder={`Type your immediate thought sentence for "${activeWord}"...`}
              className="flex-1 bg-[#101B2D] border border-slate-700 rounded px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-[#101B2D] hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-white rounded cursor-pointer"
            >
              <span>Save &amp; Next</span>
              <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </form>
        </div>

        {entries.length > 0 && (
          <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-3">
            <h2 className="text-lg font-display font-bold text-white">
              Recorded WAT Responses ({entries.length})
            </h2>
            <ul className="divide-y divide-slate-800/70 text-sm">
              {entries.map((entry, idx) => (
                <li key={idx} className="py-2.5 flex flex-col sm:flex-row sm:gap-4">
                  <span className="font-mono text-xs text-[#D4AF37] w-32 shrink-0">
                    {entry.word}
                  </span>
                  <span className="text-slate-200">{entry.sentence}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <SsbAiFeedbackPanel
          type="wat"
          promptText="Batch of SSB Word Association Test (WAT) responses"
          responseText={compiledBatch || (currentSentence ? `${activeWord} -> ${currentSentence}` : '')}
        />
      </div>
    </div>
  );
};
