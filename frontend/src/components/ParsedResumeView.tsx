import React, { useState } from 'react';
import { BookOpen, Briefcase, Code, GraduationCap, Award, ChevronDown, ChevronUp, FileText } from 'lucide-react';

interface ParsedResumeViewProps {
  parsedData: {
    raw_text: string;
    education: string[];
    experience: string[];
    projects: string[];
    skills: string[];
    certifications: string[];
    miscellaneous: string[];
    detected_skills: Record<string, string[]>;
  };
}

export const ParsedResumeView: React.FC<ParsedResumeViewProps> = ({ parsedData }) => {
  const [isRawTextOpen, setIsRawTextOpen] = useState(false);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'programming_languages':
        return <Code className="w-4 h-4 text-violet-400" />;
      case 'frontend':
      case 'backend':
        return <Code className="w-4 h-4 text-blue-400" />;
      case 'databases':
        return <Code className="w-4 h-4 text-emerald-400" />;
      default:
        return <Code className="w-4 h-4 text-amber-400" />;
    }
  };

  const getCategoryLabel = (category: string) => {
    return category
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  // Check if there are any sections parsed
  const hasSections =
    parsedData.education.length > 0 ||
    parsedData.experience.length > 0 ||
    parsedData.projects.length > 0 ||
    parsedData.certifications.length > 0;

  return (
    <div className="w-full space-y-6">
      {/* Skills Badges Category-wise */}
      {Object.keys(parsedData.detected_skills).length > 0 && (
        <div className="glass-panel p-6">
          <h4 className="text-md font-semibold text-slate-100 mb-4 flex items-center gap-2">
            <Code className="w-5 h-5 text-brand-400" />
            Detected Technical Skills
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(parsedData.detected_skills).map(([category, skills]) => (
              <div key={category} className="p-4 bg-slate-950/40 border border-slate-800/80 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  {getCategoryIcon(category)}
                  <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase">
                    {getCategoryLabel(category)}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs font-medium bg-brand-500/10 text-brand-300 rounded-lg border border-brand-500/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Render Key Sections */}
      {hasSections ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Education */}
          {parsedData.education.length > 0 && (
            <div className="glass-panel p-6 flex flex-col">
              <h4 className="text-md font-semibold text-slate-100 mb-3.5 flex items-center gap-2.5">
                <GraduationCap className="w-5 h-5 text-indigo-400" />
                Education
              </h4>
              <ul className="space-y-3.5 text-sm text-slate-300 flex-1">
                {parsedData.education.map((item, idx) => (
                  <li key={idx} className="pl-4 border-l-2 border-indigo-500/40 py-0.5">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Experience */}
          {parsedData.experience.length > 0 && (
            <div className="glass-panel p-6 flex flex-col">
              <h4 className="text-md font-semibold text-slate-100 mb-3.5 flex items-center gap-2.5">
                <Briefcase className="w-5 h-5 text-emerald-400" />
                Experience
              </h4>
              <ul className="space-y-3.5 text-sm text-slate-300 flex-1">
                {parsedData.experience.map((item, idx) => (
                  <li key={idx} className="pl-4 border-l-2 border-emerald-500/40 py-0.5">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Projects */}
          {parsedData.projects.length > 0 && (
            <div className="glass-panel p-6 flex flex-col">
              <h4 className="text-md font-semibold text-slate-100 mb-3.5 flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-sky-400" />
                Projects
              </h4>
              <ul className="space-y-3.5 text-sm text-slate-300 flex-1">
                {parsedData.projects.map((item, idx) => (
                  <li key={idx} className="pl-4 border-l-2 border-sky-500/40 py-0.5">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Certifications */}
          {parsedData.certifications.length > 0 && (
            <div className="glass-panel p-6 flex flex-col">
              <h4 className="text-md font-semibold text-slate-100 mb-3.5 flex items-center gap-2.5">
                <Award className="w-5 h-5 text-amber-400" />
                Certifications
              </h4>
              <ul className="space-y-3.5 text-sm text-slate-300 flex-1">
                {parsedData.certifications.map((item, idx) => (
                  <li key={idx} className="pl-4 border-l-2 border-amber-500/40 py-0.5">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <div className="glass-panel p-8 text-center text-slate-400">
          No structured sections (Education, Experience, Projects) were auto-detected. We will use raw text processing.
        </div>
      )}

      {/* Raw Extracted Text (Collapsible) */}
      <div className="glass-panel border-slate-800/60">
        <button
          onClick={() => setIsRawTextOpen(!isRawTextOpen)}
          className="flex items-center justify-between w-full p-4 text-left font-medium text-slate-300 hover:text-slate-100 transition-colors"
        >
          <span className="flex items-center gap-2 text-sm">
            <FileText className="w-4 h-4 text-slate-400" />
            Raw Parsed Text Preview
          </span>
          {isRawTextOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {isRawTextOpen && (
          <div className="p-4 border-t border-slate-800 bg-slate-950/60 rounded-b-2xl">
            <pre className="text-xs text-slate-400 font-mono whitespace-pre-wrap leading-relaxed max-h-[300px] overflow-y-auto">
              {parsedData.raw_text}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};
