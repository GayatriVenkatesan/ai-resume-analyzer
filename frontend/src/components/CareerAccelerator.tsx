import React, { useState } from 'react';
import { Compass, BookOpen, Mail, FileText, Copy, Check, ChevronDown, ChevronUp, PlusCircle } from 'lucide-react';

interface ProjectRecommendation {
  title: string;
  target_missing_skill: string;
  problem_statement: string;
  tech_stack: string;
  core_features: string[];
  implementation_steps: string[];
  resume_bullet_after_completion: string;
}

interface CourseworkTranslation {
  course_name: string;
  market_tags: string;
}

interface OutreachDrafts {
  linkedin_connection_note: string;
  recruiter_cold_message: string;
  internship_application_email: string;
}

interface CareerAcceleratorProps {
  projectRecommendations: ProjectRecommendation[];
  courseworkTranslation: CourseworkTranslation[];
  outreachDrafts: OutreachDrafts;
  coverLetter: string;
}

export const CareerAccelerator: React.FC<CareerAcceleratorProps> = ({
  projectRecommendations,
  courseworkTranslation,
  outreachDrafts,
  coverLetter
}) => {
  const [activeTab, setActiveTab] = useState<'projects' | 'coursework' | 'outreach' | 'coverletter'>('projects');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [openProjectIdx, setOpenProjectIdx] = useState<number | null>(0);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const getTabClass = (tab: typeof activeTab) => {
    return `flex items-center gap-2 px-4 py-3 border-b-2 font-medium text-sm transition-all ${
      activeTab === tab
        ? 'border-brand-500 text-brand-400 bg-brand-500/5'
        : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/30'
    }`;
  };

  return (
    <div className="w-full glass-panel overflow-hidden">
      {/* Tab bar header */}
      <div className="flex border-b border-slate-800/80 bg-slate-900/20 overflow-x-auto">
        <button onClick={() => setActiveTab('projects')} className={getTabClass('projects')}>
          <Compass className="w-4 h-4" />
          Project Gap Finder
        </button>
        <button onClick={() => setActiveTab('coursework')} className={getTabClass('coursework')}>
          <BookOpen className="w-4 h-4" />
          Coursework Translator
        </button>
        <button onClick={() => setActiveTab('outreach')} className={getTabClass('outreach')}>
          <Mail className="w-4 h-4" />
          Outreach Auto-Drafts
        </button>
        <button onClick={() => setActiveTab('coverletter')} className={getTabClass('coverletter')}>
          <FileText className="w-4 h-4" />
          Cover Letter Builder
        </button>
      </div>

      {/* Tab panel body */}
      <div className="p-6">
        {/* Tab 1: Project Gap Finder */}
        {activeTab === 'projects' && (
          <div className="space-y-4">
            <div>
              <h4 className="text-md font-semibold text-slate-200 mb-1">Targeted Skill Projects</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                We identified technologies missing from your profile that were required by the job description. Complete these projects to fill the skill gaps!
              </p>
            </div>

            {projectRecommendations.length > 0 ? (
              <div className="space-y-3.5 mt-4">
                {projectRecommendations.map((project, idx) => {
                  const isOpen = openProjectIdx === idx;
                  return (
                    <div key={idx} className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950/20">
                      <button
                        onClick={() => setOpenProjectIdx(isOpen ? null : idx)}
                        className="flex items-center justify-between w-full p-4 bg-slate-900/30 hover:bg-slate-900/50 text-left transition-colors"
                      >
                        <div className="min-w-0 pr-4">
                          <span className="text-[10px] font-bold text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded-full mr-2.5">
                            Fills Gap: {project.target_missing_skill}
                          </span>
                          <span className="text-sm font-semibold text-slate-200">{project.title}</span>
                        </div>
                        {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                      </button>

                      {isOpen && (
                        <div className="p-5 border-t border-slate-800 space-y-4 text-sm text-slate-300">
                          {/* Problem statement */}
                          <div>
                            <span className="text-xs font-semibold text-slate-400 block mb-1">Problem Statement</span>
                            <p className="text-slate-300 leading-relaxed text-xs">{project.problem_statement}</p>
                          </div>

                          {/* Tech stack */}
                          <div>
                            <span className="text-xs font-semibold text-slate-400 block mb-1">Tech Stack</span>
                            <p className="font-mono text-xs text-brand-300 bg-slate-950/60 p-2 rounded-lg border border-slate-800/80 inline-block">
                              {project.tech_stack}
                            </p>
                          </div>

                          {/* Features & Steps */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <span className="text-xs font-semibold text-slate-400 block mb-1.5">Core Features</span>
                              <ul className="list-disc list-inside space-y-1 text-xs text-slate-400">
                                {project.core_features.map((feat, i) => (
                                  <li key={i}>{feat}</li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <span className="text-xs font-semibold text-slate-400 block mb-1.5">Implementation Steps</span>
                              <ol className="list-decimal list-inside space-y-1 text-xs text-slate-400">
                                {project.implementation_steps.map((step, i) => (
                                  <li key={i}>{step}</li>
                                ))}
                              </ol>
                            </div>
                          </div>

                          {/* Resume bullet after completion */}
                          <div className="p-3 bg-brand-500/5 border border-brand-500/10 rounded-xl">
                            <span className="text-xs font-semibold text-brand-400 block mb-1">Resume Bullet point to add after completion</span>
                            <div className="flex items-center justify-between gap-3 mt-1.5">
                              <p className="text-xs text-slate-200 italic">"{project.resume_bullet_after_completion}"</p>
                              <button
                                onClick={() => handleCopy(project.resume_bullet_after_completion, `proj-bullet-${idx}`)}
                                className="p-1.5 text-slate-400 hover:text-brand-300 hover:bg-slate-800 rounded transition-colors"
                              >
                                {copiedKey === `proj-bullet-${idx}` ? (
                                  <Check className="w-4 h-4 text-emerald-400" />
                                ) : (
                                  <Copy className="w-4 h-4" />
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-slate-500">No projects recommended (Skills alignment is high!).</p>
            )}
          </div>
        )}

        {/* Tab 2: Coursework Translator */}
        {activeTab === 'coursework' && (
          <div className="space-y-4">
            <div>
              <h4 className="text-md font-semibold text-slate-200 mb-1">Coursework Translator</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Cryptic course codes like "CS 4400" are ignored by recruiters. Add these industry-friendly tags to your resume instead!
              </p>
            </div>

            {courseworkTranslation.length > 0 ? (
              <div className="grid grid-cols-1 gap-3.5 mt-4">
                {courseworkTranslation.map((course, idx) => (
                  <div key={idx} className="flex justify-between items-center p-3.5 bg-slate-900/40 border border-slate-850 rounded-xl">
                    <div className="min-w-0 pr-4">
                      <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded mr-2.5">
                        {course.course_name}
                      </span>
                      <span className="text-sm text-slate-200">{course.market_tags}</span>
                    </div>
                    <button
                      onClick={() => handleCopy(course.market_tags, `course-${idx}`)}
                      className="p-1.5 text-slate-500 hover:text-slate-300 hover:bg-slate-800 rounded-lg transition-colors flex-shrink-0"
                    >
                      {copiedKey === `course-${idx}` ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">No coursework detected in your resume to translate.</p>
            )}
          </div>
        )}

        {/* Tab 3: Outreach Auto-Drafts */}
        {activeTab === 'outreach' && (
          <div className="space-y-5">
            <div>
              <h4 className="text-md font-semibold text-slate-200 mb-1">Cold Outreach Scripts</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Copy these personalized template drafts to reach out to recruiters and engineers on LinkedIn or Email.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {/* LinkedIn Note */}
              <div className="glass-panel p-4 bg-slate-950/20 border-slate-850">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold text-brand-300">LinkedIn Connection Note (Under 300 Chars)</span>
                  <button
                    onClick={() => handleCopy(outreachDrafts.linkedin_connection_note, 'linkedin')}
                    className="p-1.5 text-slate-500 hover:text-slate-300 hover:bg-slate-850 rounded transition-colors"
                  >
                    {copiedKey === 'linkedin' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed p-3 bg-slate-900/60 rounded-lg border border-slate-800/80">
                  {outreachDrafts.linkedin_connection_note}
                </p>
              </div>

              {/* Recruiter Cold Message */}
              <div className="glass-panel p-4 bg-slate-950/20 border-slate-850">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold text-brand-300">Cold Recruiter Message</span>
                  <button
                    onClick={() => handleCopy(outreachDrafts.recruiter_cold_message, 'recruiter')}
                    className="p-1.5 text-slate-500 hover:text-slate-300 hover:bg-slate-850 rounded transition-colors"
                  >
                    {copiedKey === 'recruiter' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <pre className="text-xs text-slate-400 leading-relaxed p-3 bg-slate-900/60 rounded-lg border border-slate-800/80 font-sans whitespace-pre-wrap">
                  {outreachDrafts.recruiter_cold_message}
                </pre>
              </div>

              {/* Application Email */}
              <div className="glass-panel p-4 bg-slate-950/20 border-slate-850">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold text-brand-300">Internship Application Note</span>
                  <button
                    onClick={() => handleCopy(outreachDrafts.internship_application_email, 'email')}
                    className="p-1.5 text-slate-500 hover:text-slate-300 hover:bg-slate-850 rounded transition-colors"
                  >
                    {copiedKey === 'email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <pre className="text-xs text-slate-400 leading-relaxed p-3 bg-slate-900/60 rounded-lg border border-slate-800/80 font-sans whitespace-pre-wrap">
                  {outreachDrafts.internship_application_email}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Cover Letter Builder */}
        {activeTab === 'coverletter' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="text-md font-semibold text-slate-200 mb-1">Generated Cover Letter</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Tailored specifically to the job description using your projects and skills.
                </p>
              </div>
              <button
                onClick={() => handleCopy(coverLetter, 'coverletter')}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg border border-slate-700 transition-colors"
              >
                {copiedKey === 'coverletter' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Letter
                  </>
                )}
              </button>
            </div>

            <div className="mt-4 p-5 bg-slate-900/50 border border-slate-850 rounded-xl">
              <pre className="text-xs text-slate-300 font-sans whitespace-pre-wrap leading-relaxed max-h-[400px] overflow-y-auto">
                {coverLetter}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
