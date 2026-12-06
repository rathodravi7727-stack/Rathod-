import React, { useState } from 'react';
import { Save } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { SsbAiFeedbackPanel } from '../components/SsbAiFeedbackPanel';
import { TAT_SCENES } from '../data/practiceData';
import { useAuth } from '../contexts/AuthContext';

export const TatPage: React.FC = () => {
  const { updateProgress } = useAuth();
  const [idx, setIdx] = useState(0);
  const [story, setStory] = useState('');
  const [saved, setSaved] = useState(false);

  const card = TAT_SCENES[idx];

  const handleSave = () => {
    if (story.trim().length < 5) return;
    updateProgress((prev) => ({
      ...prev,
      ssbHistory: [
        {
          id: `tat_${Date.now()}`,
          type: 'tat' as const,
          promptTitle: card.title,
          response: story.trim(),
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
        title="TAT Thematic Apperception Lab"
        description="Write grounded, realistic stories demonstrating natural initiative, responsibility, and problem-solving under Stage II Psychological Testing."
        meta={['Stage II Psychology', '4-Minute Story Cadence']}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-wrap gap-2">
          {TAT_SCENES.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setIdx(i);
                setSaved(false);
              }}
              className={`px-3.5 py-2 text-xs font-semibold rounded border cursor-pointer ${
                idx === i
                  ? 'bg-[#D4AF37] text-[#060B14] border-[#D4AF37]'
                  : 'bg-[#0A121F] text-slate-300 border-slate-800'
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-[#0A121F] border border-slate-800 rounded-lg overflow-hidden">
            <div className="aspect-[4/3]">
              <SafeImage
                src={card.image}
                alt={card.promptContext}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 space-y-2 border-t border-slate-800">
              <p className="text-xs font-semibold text-[#D4AF37]">Psychological Framing</p>
              <p className="text-xs text-slate-300 leading-relaxed">{card.guidance}</p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4">
            <label htmlFor="tat-story" className="block text-xs font-medium text-slate-300">
              TAT Story Response (Past context · Present actions · Future outcome)
            </label>
            <textarea
              id="tat-story"
              rows={9}
              value={story}
              onChange={(e) => {
                setStory(e.target.value);
                setSaved(false);
              }}
              placeholder="Write your TAT narrative focusing on realistic planning and execution..."
              className="w-full bg-[#101B2D] border border-slate-700 rounded px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
            />
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono tabular-nums text-slate-400">
                Words: {story.trim() ? story.trim().split(/\s+/).length : 0}
              </span>
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] text-xs font-semibold rounded cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{saved ? 'Saved to Log' : 'Save TAT Story'}</span>
              </button>
            </div>
          </div>
        </div>

        <SsbAiFeedbackPanel type="tat" promptText={card.promptContext} responseText={story} />
      </div>
    </div>
  );
};
