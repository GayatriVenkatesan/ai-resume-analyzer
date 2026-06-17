import React from 'react';
import { Check, AlertTriangle, HelpCircle, ShieldAlert, Award } from 'lucide-react';

interface WeakPhraseDetail {
  line: string;
  weak_phrase: string;
  suggestion: string;
}

interface ATSScoreDashboardProps {
  scoreData: {
    overall_score: number;
    skills_alignment_score: number;
    action_verb_score: number;
    quantifiable_impact_score: number;
    formatting_structure_score: number;
    matched_skills: string[];
    missing_skills: string[];
    weak_phrases: WeakPhraseDetail[];
    missing_metrics_lines: string[];
    improvement_summary: string;
  };
}

export const ATSScoreDashboard: React.FC<ATSScoreDashboardProps> = ({ scoreData }) => {
  const {
    overall_score,
    skills_alignment_score,
    action_verb_score,
    quantifiable_impact_score,
    formatting_structure_score,
    matched_skills,
    missing_skills,
    weak_phrases,
    missing_metrics_lines,
    improvement_summary,
  } = scoreData;

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/5';
    if (score >= 50) return 'text-amber-400 border-amber-500/30 bg-amber-500/5';
    return 'text-rose-400 border-rose-500/30 bg-rose-500/5';
  };

  const getScoreBarColor = (score: number) => {
    if (score >= 80) return 'bg-emerald-500';
    if (score >= 50) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  const getScoreRating = (score: number) => {
    if (score >= 80) return 'Strong Match';
    if (score >= 50) return 'Average Match';
    return 'Needs Work';
  };

  return (
    <div className="w-full space-y-6">
      {/* Top section: Overall Score + Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Radial/Big Score Display */}
        <div className="glass-panel p-6 flex flex-col items-center justify-center text-center md:col-span-1">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Overall Match Score</span>
          <div className="relative flex items-center justify-center">
            {/* SVG circle gauge */}
            <svg className="w-32 h-32 transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="52"
                stroke="currentColor"
                strokeWidth="8"
                className="text-slate-800"
                fill="transparent"
              />
              <circle
                cx="64"
                cy="64"
                r="52"
                stroke="currentColor"
                strokeWidth="8"
                className={overall_score >= 80 ? 'text-brand-500' : overall_score >= 50 ? 'text-amber-500' : 'text-rose-500'}
                fill="transparent"
                strokeDasharray={2 * Math.PI * 52}
                strokeDashoffset={2 * Math.PI * 52 * (1 - overall_score / 100)}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute text-center">
              <span className="text-3xl font-bold text-slate-100">{overall_score}%</span>
            </div>
          </div>
          <span className={`mt-4 px-3 py-1 text-xs font-semibold rounded-full border ${getScoreColor(overall_score)}`}>
            {getScoreRating(overall_score)}
          </span>
        </div>

        {/* Sub-score progress bars */}
        <div className="glass-panel p-6 md:col-span-2 flex flex-col justify-between space-y-4">
          <h4 className="text-sm font-semibold text-slate-200">ATS Category Breakdown</h4>
          
          <div className="space-y-3">
            {/* Skills Alignment */}
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-400 mb-1">
                <span>Skills Alignment (40% weight)</span>
                <span>{skills_alignment_score}%</span>
              </div>
              <div className="w-full h-2 bg-slate-850 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-1000 ${getScoreBarColor(skills_alignment_score)}`}
                  style={{ width: `${skills_alignment_score}%` }}
                />
              </div>
            </div>

            {/* Action Verbs */}
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-400 mb-1">
                <span>Strong Action Wording (20% weight)</span>
                <span>{action_verb_score}%</span>
              </div>
              <div className="w-full h-2 bg-slate-850 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-1000 ${getScoreBarColor(action_verb_score)}`}
                  style={{ width: `${action_verb_score}%` }}
                />
              </div>
            </div>

            {/* Quantifiable Impact */}
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-400 mb-1">
                <span>Measurable Outcomes (30% weight)</span>
                <span>{quantifiable_impact_score}%</span>
              </div>
              <div className="w-full h-2 bg-slate-850 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-1000 ${getScoreBarColor(quantifiable_impact_score)}`}
                  style={{ width: `${quantifiable_impact_score}%` }}
                />
              </div>
            </div>

            {/* Formatting Structure */}
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-400 mb-1">
                <span>Resume Layout & Sections (10% weight)</span>
                <span>{formatting_structure_score}%</span>
              </div>
              <div className="w-full h-2 bg-slate-850 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-1000 ${getScoreBarColor(formatting_structure_score)}`}
                  style={{ width: `${formatting_structure_score}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Box */}
      <div className="glass-panel p-5 bg-gradient-to-r from-brand-900/10 to-indigo-900/10 border-brand-500/20">
        <h4 className="text-sm font-semibold text-brand-300 flex items-center gap-1.5 mb-2">
          <Award className="w-4 h-4" />
          ATS Feedback Summary
        </h4>
        <p className="text-sm text-slate-300 leading-relaxed">
          {improvement_summary || "Analyze your resume against the job description to generate custom improvement suggestions and matching insights."}
        </p>
      </div>

      {/* Skills Matrix (Matched vs Missing) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Matched Skills */}
        <div className="glass-panel p-6">
          <h4 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-1.5">
            <span className="p-1 bg-emerald-500/10 text-emerald-400 rounded-lg">
              <Check className="w-4 h-4" />
            </span>
            Matched Skills ({matched_skills.length})
          </h4>
          {matched_skills.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {matched_skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 text-xs font-medium bg-emerald-500/10 text-emerald-300 rounded-lg border border-emerald-500/20"
                >
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500">No overlapping technical skills matched from the job description yet.</p>
          )}
        </div>

        {/* Missing Skills */}
        <div className="glass-panel p-6">
          <h4 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-1.5">
            <span className="p-1 bg-amber-500/10 text-amber-400 rounded-lg">
              <AlertTriangle className="w-4 h-4" />
            </span>
            Missing Required Skills ({missing_skills.length})
          </h4>
          {missing_skills.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {missing_skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 text-xs font-medium bg-amber-500/10 text-amber-300 rounded-lg border border-amber-500/20"
                >
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500">Amazing! No missing required skills detected from the job description.</p>
          )}
        </div>
      </div>
    </div>
  );
};
