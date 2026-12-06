import React, { useEffect, useState } from 'react';
import { Clock, Eye, RotateCcw, Save } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { SsbAiFeedbackPanel } from '../components/SsbAiFeedbackPanel';
import { PPDT_SCENES } from '../data/practiceData';
import { useAuth } from '../contexts/AuthContext';

export const PpdtPage: React.FC = () => {
  const { updateProgress } = useAuth();
  const [sceneIdx, setSceneIdx] = useState(0);
  const [phase, setPhase] = useState<'ready' | 'viewing' | 'writing'>('ready');
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [characters, setCharacters] = useState('');
  const [story, setStory] = useState('');
  const [savedMsg, setSavedMsg] = useState(false);

  const scene = PPDT_SCENES[sceneIdx];

  useEffect(() => {
    if (phase === 'ready') return;
    if (secondsLeft <= 0) {
      if (phase === 'viewing') {
        setPhase('writing');
        setSecondsLeft(240);
      }
      return;
    }
    const timer = window.setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearInterval(timer);
  }, [phase, secondsLeft]);

  const startTimedDrill = () => {
    setPhase('viewing');
    setSecondsLeft(30);
    setSavedMsg(false);
  };

  const resetDrill = () => {
    setPhase('ready');
    setSecondsLeft(30);
    setSavedMsg(false);
  };

  const handleSaveStory = () => {
    if (story.trim().length < 5) return;
    updateProgress((prev) => ({
      ...prev,
      ssbHistory: [
        {
          id: `ppdt_${Date.now()}`,
          type: 'ppdt' as const,
          promptTitle: scene.title,
          response: `${characters ? `[Characters: ${characters}] ` : ''}${story.trim()}`,
          createdAt: new Date().toISOString().slice(0, 10),
        },
        ...prev.ssbHistory,
      ].slice(0, 20),
    }));
    setSavedMsg(true);
  };

  const formatSecs = (s: number) => {
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  return (
    <div>
      <PageHeader
        category="SSB Interview Centre"
        title="PPDT Practice Studio"
        description="Practice Day-1 Picture Perception & Discussion Test with authentic 30-second viewing and 4-minute story-writing cadence."
        meta={['Stage I Screening', '30s View + 4m Write']}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            {PPDT_SCENES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSceneIdx(idx);
                  resetDrill();
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded border cursor-pointer ${
                  sceneIdx === idx
                    ? 'bg-[#D4AF37] text-[#060B14] border-[#D4AF37]'
                    : 'bg-[#0A121F] text-slate-300 border-slate-800'
                }`}
              >
                {s.title}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#101B2D] border border-slate-700 rounded text-xs font-mono tabular-nums text-[#D4AF37]">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {phase === 'viewing'
                  ? `Observe: ${secondsLeft}s`
                  : phase === 'writing'
                  ? `Write: ${formatSecs(secondsLeft)}`
                  : 'Untimed / Ready'}
              </span>
            </span>
            <button
              type="button"
              onClick={startTimedDrill}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] text-xs font-semibold rounded cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Start 30s Drill</span>
            </button>
            {phase !== 'ready' && (
              <button
                type="button"
                onClick={resetDrill}
                className="inline-flex items-center gap-1 px-3 py-2 border border-slate-700 text-xs text-slate-300 rounded cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-[#0A121F] border border-slate-800 rounded-lg overflow-hidden">
            <div className="aspect-[4/3] relative bg-black">
              {phase === 'writing' ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-2 bg-[#060B14]">
                  <p className="text-sm font-semibold text-white">30-Second Picture Window Closed</p>
                  <p className="text-xs text-slate-400">
                    Complete your character box and story from memory just like the real SSB screening hall.
                  </p>
                </div>
              ) : (
                <SafeImage
                  src={scene.image}
                  alt={scene.promptContext}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="p-5 space-y-2 border-t border-slate-800">
              <p className="text-xs font-semibold text-[#D4AF37]">Coach Guidance</p>
              <p className="text-xs text-slate-300 leading-relaxed">{scene.guidance}</p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="ppdt-chars" className="block text-xs font-medium text-slate-300">
                Action &amp; Characters Box (e.g., M/21/+ve · F/20/+ve · Action: Inspecting culvert)
              </label>
              <input
                id="ppdt-chars"
                type="text"
                value={characters}
                onChange={(e) => setCharacters(e.target.value)}
                placeholder="Age / Sex / Mood + Main Action line..."
                className="w-full bg-[#101B2D] border border-slate-700 rounded px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="ppdt-story" className="block text-xs font-medium text-slate-300">
                Your PPDT Story (100–130 words recommended)
              </label>
              <textarea
                id="ppdt-story"
                rows={7}
                value={story}
                onChange={(e) => {
                  setStory(e.target.value);
                  setSavedMsg(false);
                }}
                placeholder="Name your central character, establish what led to the situation, describe concrete steps taken, and state the practical outcome..."
                className="w-full bg-[#101B2D] border border-slate-700 rounded px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono tabular-nums text-slate-400">
                Word Count: {story.trim() ? story.trim().split(/\s+/).length : 0}
              </span>
              <button
                type="button"
                onClick={handleSaveStory}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] text-xs font-semibold rounded cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{savedMsg ? 'Saved to Log' : 'Save Story'}</span>
              </button>
            </div>
          </div>
        </div>

        <SsbAiFeedbackPanel
          type="ppdt"
          promptText={scene.promptContext}
          responseText={`${characters ? `Action/Characters: ${characters}\n` : ''}${story}`}
        />
      </div>
    </div>
  );
};
