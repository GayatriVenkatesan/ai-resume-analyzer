import React, { useState } from 'react';
import { Sparkles, Copy, Check, ArrowRight, CornerDownRight } from 'lucide-react';

interface RewrittenLineDetail {
  old_line: string;
  new_line: string;
  reason: string;
}

interface LineByLineFeedbackProps {
  rewrittenLines: RewrittenLineDetail[];
}

export const LineByLineFeedback: React.FC<LineByLineFeedbackProps> = ({ rewrittenLines }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);
  };

  if (rewrittenLines.length === 0) {
    return (
      <div className="glass-panel p-8 text-center text-slate-400">
        No weak wording or missing metrics detected in your bullet points! Excellent job.
      </div>
    );
  }

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center gap-2 mb-1">
        <Sparkles className="w-5 h-5 text-brand-400" />
        <h3 className="text-lg font-semibold text-slate-100">Line-by-Line Improvements</h3>
      </div>
      <p className="text-sm text-slate-400 leading-relaxed max-w-2xl">
        Review specific lines flagged for weak active wording or lack of measurable outcomes. Click the copy icon to use the polished industry-standard suggestions.
      </p>

      <div className="space-y-4 mt-4">
        {rewrittenLines.map((item, idx) => (
          <div
            key={idx}
            className="glass-panel p-5 bg-slate-900/40 hover:bg-slate-900/60 transition-colors border-slate-800/80 hover:border-slate-700/80"
          >
            {/* Side by side layout for desktops, stacked for mobile */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
              {/* Left Side: Original Bullet */}
              <div className="p-4 bg-slate-950/50 border border-slate-800/60 rounded-xl flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-rose-400 uppercase tracking-widest block mb-1">
                    Original Bullet
                  </span>
                  <p className="text-sm text-slate-400 italic leading-relaxed">
                    "{item.old_line}"
                  </p>
                </div>
              </div>

              {/* Right Side: Suggested Rewrite */}
              <div className="p-4 bg-brand-950/10 border border-brand-500/20 rounded-xl flex flex-col justify-between relative">
                <div>
                  <span className="text-[10px] font-bold text-brand-400 uppercase tracking-widest block mb-1">
                    Recommended Rewrite
                  </span>
                  <p className="text-sm text-slate-200 font-medium leading-relaxed pr-8">
                    "{item.new_line}"
                  </p>
                </div>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-800/50">
                  <p className="text-xs text-slate-400 flex items-center gap-1.5 min-w-0 pr-4">
                    <CornerDownRight className="w-3.5 h-3.5 text-brand-400 flex-shrink-0" />
                    <span className="truncate">{item.reason}</span>
                  </p>
                  <button
                    onClick={() => handleCopy(item.new_line, idx)}
                    className="p-2 text-slate-400 hover:text-brand-300 hover:bg-brand-500/10 rounded-lg transition-all flex-shrink-0"
                    title="Copy Suggestion"
                  >
                    {copiedIndex === idx ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
