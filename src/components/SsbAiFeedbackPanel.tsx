import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Sparkles } from 'lucide-react';

export interface SsbAiFeedback {
  olqsDemonstrated: string[];
  strengths: string[];
  improvements: string[];
  modelTip: string;
  summary: string;
}

interface SsbAiFeedbackPanelProps {
  type: 'ppdt' | 'tat' | 'wat' | 'srt';
  promptText: string;
  responseText: string;
}

export const SsbAiFeedbackPanel: React.FC<SsbAiFeedbackPanelProps> = ({
  type,
  promptText,
  responseText,
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<SsbAiFeedback | null>(null);

  const requestFeedback = async () => {
    if (responseText.trim().length < 5) {
      setError('Write at least a brief response above before requesting SSB feedback.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/ssb/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type,
          prompt: promptText,
          response: responseText,
        }),
      });
      const data = (await res.json()) as { feedback?: SsbAiFeedback; error?: string };
      if (!res.ok || !data.feedback) {
        setError(data.error || 'Unable to generate AI assessment right now.');
        return;
      }
      setFeedback(data.feedback);
    } catch {
      setError('Network error while contacting the SSB Assessment service.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h3 className="text-lg font-display font-bold text-white">
            Optional SSB Psychologist Feedback
          </h3>
          <p className="text-xs text-slate-400">
            Evaluate your response against the 15 Officer Like Qualities (OLQs).
          </p>
        </div>
        <button
          type="button"
          disabled={loading}
          onClick={requestFeedback}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#101B2D] hover:bg-slate-800 border border-[#D4AF37]/60 text-[#D4AF37] text-xs font-semibold rounded transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
        >
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{loading ? 'Evaluating Response...' : 'Evaluate with AI Assessor'}</span>
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 bg-rose-950/30 border border-rose-500/40 rounded p-3.5 text-xs text-rose-200"
        >
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {feedback && (
        <div className="space-y-4 pt-3 border-t border-slate-800/80 text-sm">
          <p className="text-slate-200 leading-relaxed">{feedback.summary}</p>

          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#34D399]">
              OLQs Demonstrated
            </p>
            <p className="text-xs sm:text-sm text-slate-300">
              {feedback.olqsDemonstrated.join(' · ')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#101B2D]/70 border border-slate-800 rounded p-4 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#34D399]">
                Key Strengths
              </p>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {feedback.strengths.map((s, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#34D399] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#101B2D]/70 border border-slate-800 rounded p-4 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                Actionable Improvements
              </p>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {feedback.improvements.map((imp, i) => (
                  <li key={i}>• {imp}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-[#101B2D]/40 border border-slate-800 rounded p-3.5 text-xs text-slate-300">
            <span className="font-semibold text-[#D4AF37]">Framing Tip: </span>
            {feedback.modelTip}
          </div>
        </div>
      )}
    </div>
  );
};
