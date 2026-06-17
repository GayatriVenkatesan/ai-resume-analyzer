import React from 'react';
import { Calendar, FileText, TrendingUp, Sparkles, CheckCircle } from 'lucide-react';

interface HistoryItem {
  id: number;
  resume_filename: string;
  job_title: string;
  overall_score: number;
  skills_alignment_score: number;
  action_verb_score: number;
  quantifiable_impact_score: number;
  formatting_structure_score: number;
  created_at: string;
}

interface HistoryDashboardProps {
  history: HistoryItem[];
  onSelectOldRun?: (run: HistoryItem) => void;
}

export const HistoryDashboard: React.FC<HistoryDashboardProps> = ({ history, onSelectOldRun }) => {
  if (history.length === 0) {
    return (
      <div className="glass-panel p-8 text-center text-slate-500">
        No analysis history recorded yet. Complete an analysis and save your results to begin tracking improvements!
      </div>
    );
  }

  // Calculate score delta
  const latestRun = history[0];
  const oldestRun = history[history.length - 1];
  const scoreDelta = latestRun.overall_score - oldestRun.overall_score;

  const formatDate = (dateString: string) => {
    const d = new Date(dateString);
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="w-full space-y-6">
      {/* Improvement Metrics Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Total Runs */}
        <div className="glass-panel p-5 bg-slate-900/30 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Total Analyses</span>
            <span className="text-3xl font-extrabold text-slate-100 mt-1 block">{history.length}</span>
          </div>
          <div className="p-3 bg-brand-500/10 text-brand-400 rounded-2xl">
            <FileText className="w-6 h-6" />
          </div>
        </div>

        {/* Current Best Score */}
        <div className="glass-panel p-5 bg-slate-900/30 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Latest Score</span>
            <span className="text-3xl font-extrabold text-slate-100 mt-1 block">{latestRun.overall_score}%</span>
          </div>
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-2xl">
            <CheckCircle className="w-6 h-6" />
          </div>
        </div>

        {/* Score Improvement Delta */}
        <div className="glass-panel p-5 bg-slate-900/30 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Score Progression</span>
            <span className={`text-3xl font-extrabold mt-1 block ${scoreDelta >= 0 ? 'text-emerald-400' : 'text-slate-400'}`}>
              {scoreDelta > 0 ? `+${scoreDelta.toFixed(1)}` : scoreDelta.toFixed(1)}%
            </span>
          </div>
          <div className={`p-3 rounded-2xl ${scoreDelta > 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-500'}`}>
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Timeline Trend Visualizations (CSS Sparklines) */}
      <div className="glass-panel p-6">
        <h4 className="text-sm font-semibold text-slate-200 mb-4 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-brand-400" />
          Overall Match Trend
        </h4>
        
        {/* Simple visual bar chart representing historical progression */}
        <div className="flex items-end justify-between gap-3 h-24 pt-4 px-2 border-b border-slate-800">
          {[...history].reverse().map((item, idx) => (
            <div key={item.id} className="flex-1 flex flex-col items-center group relative">
              {/* Tooltip */}
              <div className="absolute bottom-full mb-2 hidden group-hover:block bg-slate-900 border border-slate-700 px-2 py-1 rounded text-[10px] text-slate-200 z-10 whitespace-nowrap shadow-xl">
                {item.overall_score}% - {item.job_title}
              </div>
              <div
                className="w-full bg-brand-500/30 group-hover:bg-brand-500 rounded-t transition-all duration-500 cursor-pointer"
                style={{ height: `${item.overall_score}%` }}
                onClick={() => onSelectOldRun && onSelectOldRun(item)}
              />
              <span className="text-[9px] text-slate-500 mt-2 truncate w-full text-center">
                #{idx + 1}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* History table list */}
      <div className="glass-panel overflow-hidden">
        <div className="p-5 border-b border-slate-800/80">
          <h4 className="text-sm font-semibold text-slate-200">Historical Submissions</h4>
        </div>
        <div className="divide-y divide-slate-800/60 max-h-[300px] overflow-y-auto">
          {history.map((run) => (
            <div
              key={run.id}
              onClick={() => onSelectOldRun && onSelectOldRun(run)}
              className="flex items-center justify-between p-4 hover:bg-slate-900/30 cursor-pointer transition-colors text-sm"
            >
              <div className="min-w-0 pr-4 space-y-1">
                <p className="font-semibold text-slate-200 truncate">{run.job_title}</p>
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatDate(run.created_at)}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                  <span className="truncate max-w-[150px]">{run.resume_filename}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <span className="font-bold text-slate-100 block">{run.overall_score}%</span>
                  <span className="text-[10px] text-slate-500 block">match</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
