import React, { useState } from 'react';
import { Lightbulb, Save } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SsbAiFeedbackPanel } from '../components/SsbAiFeedbackPanel';
import { SRT_SITUATIONS } from '../data/practiceData';
import { useAuth } from '../contexts/AuthContext';

export const SrtPage: React.FC = () => {
  const { updateProgress } = useAuth();
  const [idx, setIdx] = useState(0);
  const [response, setResponse] = useState('');
  const [showTip, setShowTip] = useState(false);
  const [saved, setSaved] = useState(false);

  const item = SRT_SITUATIONS[idx];

  const handleSave = () => {
    if (response.trim().length < 5) return;
    updateProgress((prev) => ({
      ...prev,
      ssbHistory: [
        {
          id: `srt_${Date.now()}`,
          type: 'srt' as const,
          promptTitle: `SRT #${idx + 1}`,
          response: response.trim(),
          createdAt: new Date().toISOString().slice(0, 10),
        },
        ...prev.ssbHistory,
      ].slice(0, 20),
    }));
    setSaved(true);
  };

  return (
    <div>
      <PageHeader
        category="SSB Interview Centre"
        title="SRT Situation Reaction Test"
        description="Train rapid, practical, action-complete reactions to everyday leadership and emergency dilemmas (30 seconds per situation benchmark)."
        meta={[`${SRT_SITUATIONS.length} Field Scenarios`, 'Stage II Psychology']}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="flex flex-wrap gap-2">
          {SRT_SITUATIONS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setIdx(i);
                setResponse('');
                setShowTip(false);
                setSaved(false);
              }}
              className={`px-3.5 py-2 text-xs font-mono font-semibold rounded border cursor-pointer ${
                idx === i
                  ? 'bg-[#D4AF37] text-[#060B14] border-[#D4AF37]'
                  : 'bg-[#0A121F] text-slate-300 border-slate-800'
              }`}
            >
              SRT #{i + 1}
            </button>
          ))}
        </div>

        <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-5">
          <div className="space-y-2">
            <p className="text-xs font-mono text-[#D4AF37]">
              Scenario {idx + 1} of {SRT_SITUATIONS.length}
            </p>
            <h2 className="text-lg sm:text-xl font-medium text-white leading-relaxed">
              {item.situation}
            </h2>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="srt-response" className="block text-xs font-medium text-slate-300">
              Your Immediate Action Plan (1–3 crisp sentences)
            </label>
            <textarea
              id="srt-response"
              rows={4}
              value={response}
              onChange={(e) => {
                setResponse(e.target.value);
                setSaved(false);
              }}
              placeholder="State concrete steps you will take from start to resolution..."
              className="w-full bg-[#101B2D] border border-slate-700 rounded px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setShowTip((t) => !t)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-slate-700 text-xs font-medium text-slate-200 rounded cursor-pointer"
            >
              <Lightbulb className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
              <span>{showTip ? 'Hide Officer Approach' : 'Reveal Officer Approach'}</span>
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] text-xs font-semibold rounded cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{saved ? 'Saved to Log' : 'Save Response'}</span>
            </button>
          </div>

          {showTip && (
            <div className="bg-[#101B2D] border border-slate-800 rounded p-4 text-xs sm:text-sm text-slate-300">
              <span className="font-semibold text-[#34D399]">Key Action Principle: </span>
              {item.tip}
            </div>
          )}
        </div>

        <SsbAiFeedbackPanel type="srt" promptText={item.situation} responseText={response} />
      </div>
    </div>
  );
};
