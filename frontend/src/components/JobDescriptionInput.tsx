import React from 'react';
import { Briefcase, ArrowRight, Trash2 } from 'lucide-react';

interface JobDescriptionInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
  isResumeUploaded: boolean;
}

export const JobDescriptionInput: React.FC<JobDescriptionInputProps> = ({
  value,
  onChange,
  onSubmit,
  isLoading,
  isResumeUploaded
}) => {
  const minCharCount = 50;
  const isTooShort = value.trim().length < minCharCount;

  return (
    <div className="w-full glass-panel p-6">
      <div className="flex items-center justify-between mb-3.5">
        <h3 className="text-lg font-semibold text-slate-100 flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-brand-400" />
          Target Job Description
        </h3>
        {value.length > 0 && (
          <button
            onClick={() => onChange('')}
            className="text-slate-500 hover:text-rose-400 p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
            title="Clear Text"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste the internship or job description here to analyze matching keywords, required skills, and ATS alignment..."
          className="w-full min-h-[160px] p-4 bg-slate-950/60 border border-slate-800 rounded-xl text-slate-200 text-sm placeholder-slate-600 focus:outline-none focus:border-brand-500/80 focus:ring-1 focus:ring-brand-500/30 transition-all resize-y leading-relaxed"
          maxLength={10000}
        />
        
        {/* Character count & status helper */}
        <div className="flex justify-between items-center mt-2.5">
          <span className={`text-xs ${isTooShort && value.length > 0 ? 'text-amber-400' : 'text-slate-500'}`}>
            {value.length > 0 && isTooShort
              ? `Min. ${minCharCount} characters required (${value.length}/${minCharCount})`
              : `${value.length} characters`}
          </span>
          
          <button
            onClick={onSubmit}
            disabled={isLoading || isTooShort || !isResumeUploaded}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${
              isLoading || isTooShort || !isResumeUploaded
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-800/80'
                : 'bg-brand-600 hover:bg-brand-500 text-slate-100 shadow-lg shadow-brand-600/20 active:scale-95'
            }`}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4 text-slate-300" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Analyzing...
              </span>
            ) : (
              <>
                Analyze Match
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
