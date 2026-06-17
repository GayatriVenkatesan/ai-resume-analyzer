import { useState, useEffect } from 'react';
import { FileText, Compass, Sparkles, History, AlertCircle, RefreshCw, Cpu, Database, Save, ArrowLeft, Layers } from 'lucide-react';
import { ResumeUpload } from './components/ResumeUpload';
import { ParsedResumeView } from './components/ParsedResumeView';
import { JobDescriptionInput } from './components/JobDescriptionInput';
import { ATSScoreDashboard } from './components/ATSScoreDashboard';
import { LineByLineFeedback } from './components/LineByLineFeedback';
import { CareerAccelerator } from './components/CareerAccelerator';
import { HistoryDashboard } from './components/HistoryDashboard';

const API_BASE_URL = 'http://127.0.0.1:8000';

function App() {
  const [activeTab, setActiveTab] = useState<'upload' | 'results' | 'history'>('upload');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  
  // App data states
  const [parsedData, setParsedData] = useState<any>(null);
  const [jobDescription, setJobDescription] = useState<string>('');
  const [scoreData, setScoreData] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  
  // Status states
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isBackendHealthy, setIsBackendHealthy] = useState<boolean>(false);
  const [demoMode, setDemoMode] = useState<boolean>(false);

  // Check backend health on mount
  useEffect(() => {
    checkBackendHealth();
    fetchHistory();
  }, []);

  const checkBackendHealth = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/health`);
      if (res.ok) {
        setIsBackendHealthy(true);
        setError(null);
      } else {
        setIsBackendHealthy(false);
      }
    } catch (err) {
      setIsBackendHealthy(false);
    }
  };

  const fetchHistory = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/analysis/history`);
      if (res.ok) {
        const data = await res.json();
        setHistory(data);
      }
    } catch (err) {
      console.warn("Failed to fetch history from backend.");
    }
  };

  const handleFileSelect = async (file: File) => {
    setSelectedFile(file);
    setIsUploading(true);
    setError(null);

    // Call Upload API
    try {
      if (!isBackendHealthy && demoMode) {
        // Generate Mock parsed data
        setTimeout(() => {
          setParsedData({
            raw_text: "Alex Student\nemail: alex@college.edu\n\nEducation:\nBS Computer Science, State University, 2026\n\nSkills:\nPython, JavaScript, React, SQL, Git, HTML, CSS\n\nExperience:\n- Worked on python backend scripts\n- Responsible for frontend web design\n- Helped database migrator",
            education: ["BS Computer Science, State University, 2026"],
            experience: [
              "Worked on python backend scripts",
              "Responsible for frontend web design",
              "Helped database migrator"
            ],
            projects: [],
            skills: ["Python", "JavaScript", "React", "SQL", "Git", "HTML", "CSS"],
            certifications: [],
            miscellaneous: [],
            detected_skills: {
              programming_languages: ["Python", "JavaScript", "SQL"],
              frontend: ["React", "HTML", "CSS"],
              devops: ["Git"]
            }
          });
          setIsUploading(false);
        }, 1500);
        return;
      }

      const formData = new FormData();
      formData.append('file', file);
      
      const res = await fetch(`${API_BASE_URL}/api/resume/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const errJson = await res.json();
        throw new Error(errJson.detail?.message || "Failed to parse document.");
      }

      const data = await res.json();
      setParsedData(data);
    } catch (err: any) {
      setError(err.message || "Failed to parse file. Ensure FastAPI backend is running.");
      setSelectedFile(null);
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileClear = () => {
    setSelectedFile(null);
    setParsedData(null);
    setScoreData(null);
    setJobDescription('');
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!parsedData || !jobDescription.trim()) return;
    setIsAnalyzing(true);
    setError(null);

    try {
      if (!isBackendHealthy && demoMode) {
        // Simulated AI analysis response
        setTimeout(() => {
          setScoreData({
            overall_score: 71.5,
            skills_alignment_score: 60.0,
            action_verb_score: 50.0,
            quantifiable_impact_score: 0.0,
            formatting_structure_score: 75.0,
            matched_skills: ["Python", "React", "SQL"],
            missing_skills: ["FastAPI", "Docker", "Kubernetes", "AWS"],
            weak_phrases: [
              {
                line: "Responsible for frontend web design",
                weak_phrase: "responsible for",
                suggestion: "Replace 'responsible for' with a strong action verb (e.g., Designed, Spearheaded)."
              },
              {
                line: "Helped database migrator",
                weak_phrase: "helped",
                suggestion: "Replace 'helped' with optimized, automated or orchestrated."
              }
            ],
            missing_metrics_lines: [
              "Worked on python backend scripts",
              "Responsible for frontend web design",
              "Helped database migrator"
            ],
            improvement_summary: "Your resume matches Python, React, and SQL, but lacks backend/DevOps skills (FastAPI, Docker, Kubernetes) required by the description. Bullet points are descriptive rather than impact-driven; adding quantifiable achievements and strong action verbs will increase your match rate.",
            section_feedback: {
              experience: "Rewrite your tasks using active verbs (Engineered, Optimised) and specify metrics (e.g. 'improved performance by 25%').",
              skills: "Group skills into backend/frontend categories to present developer readiness."
            },
            rewritten_lines: [
              {
                old_line: "Worked on python backend scripts",
                new_line: "Engineered robust Python automation scripts, optimizing file processing speed by [X]%.",
                reason: "Replaced weak phrasing with 'Engineered' and integrated performance metric parameters."
              },
              {
                old_line: "Responsible for frontend web design",
                new_line: "Architected responsive web pages using React and Tailwind CSS, increasing user conversion by [Y]%.",
                reason: "Used action verb 'Architected' and added quantifiable outcome markers."
              }
            ],
            project_recommendations: [
              {
                title: "Containerized FastAPI Deployment System",
                target_missing_skill: "Docker",
                problem_statement: "Hiring companies require deployments proficiencies. Implement a containerized full-stack API to fill this gap.",
                tech_stack: "FastAPI, Docker, SQLite",
                core_features: ["REST API routes", "Multistage Docker build", "Automated tests"],
                implementation_steps: ["Initialize FastAPI", "Configure Dockerfile", "Run container health checks"],
                resume_bullet_after_completion: "Architected containerized REST APIs using FastAPI and deployed utilizing Docker, decreasing latency by [X]%."
              }
            ],
            coursework_translation: [
              {
                course_name: "CS 101",
                market_tags: "Data Structures & Algorithmic Complexity, Object Oriented Designs"
              }
            ],
            outreach_drafts: {
              linkedin_connection_note: "Hi [Name], I'm a student developer learning software engineering. I noticed your work and would love to connect!",
              recruiter_cold_message: "Dear Recruiter,\n\nI hope you are well. I'm a student at [University]. I recently saw your open Developer role and wanted to express interest. I have attached my resume.\n\nBest,\nAlex",
              internship_application_email: "Subject: Application for Developer Internship - Alex\n\nDear Team,\n\nI am applying for the Developer role. With my skills in Python and React, I am excited about this opportunity.\n\nSincerely,\nAlex"
            },
            cover_letter: "Dear Hiring Team,\n\nI am writing to express my strong interest in the Developer vacancy. As a student developer, I have built web layouts using React, Python, and SQL.\n\nI look forward to discussing how I can contribute.\n\nSincerely,\nAlex",
            next_steps: ["Integrate Docker to your project skills.", "Rewrite bullet points using action verbs.", "Connect with team members using the LinkedIn templates."]
          });
          setIsAnalyzing(false);
          setActiveTab('results');
        }, 2000);
        return;
      }

      const res = await fetch(`${API_BASE_URL}/api/analysis`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resume_text: parsedData.raw_text,
          parsed_resume: {
            education: parsedData.education,
            experience: parsedData.experience,
            projects: parsedData.projects,
            skills: parsedData.skills,
            certifications: parsedData.certifications,
            miscellaneous: parsedData.miscellaneous
          },
          detected_skills: parsedData.detected_skills,
          job_description: jobDescription
        }),
      });

      if (!res.ok) {
        const errJson = await res.json();
        throw new Error(errJson.detail?.message || "Failed to analyze scores.");
      }

      const data = await res.json();
      setScoreData(data);
      setActiveTab('results');
    } catch (err: any) {
      setError(err.message || "Failed to complete analysis. Please verify your connection.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSaveResult = async () => {
    if (!scoreData) return;
    setIsSaving(true);
    try {
      if (!isBackendHealthy && demoMode) {
        setTimeout(() => {
          const mockItem = {
            id: Date.now(),
            resume_filename: selectedFile?.name || 'resume.pdf',
            job_title: 'Software Engineer Target',
            overall_score: scoreData.overall_score,
            skills_alignment_score: scoreData.skills_alignment_score,
            action_verb_score: scoreData.action_verb_score,
            quantifiable_impact_score: scoreData.quantifiable_impact_score,
            formatting_structure_score: scoreData.formatting_structure_score,
            created_at: new Date().toISOString()
          };
          setHistory([mockItem, ...history]);
          setIsSaving(false);
          alert("Saved to history dashboard (Demo Mode)!");
        }, 1000);
        return;
      }

      const res = await fetch(`${API_BASE_URL}/api/analysis/save`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resume_filename: selectedFile?.name || 'resume.pdf',
          job_title: jobDescription.split('\n')[0].substring(0, 40) || 'Software Role',
          overall_score: scoreData.overall_score,
          skills_alignment_score: scoreData.skills_alignment_score,
          action_verb_score: scoreData.action_verb_score,
          quantifiable_impact_score: scoreData.quantifiable_impact_score,
          formatting_structure_score: scoreData.formatting_structure_score
        }),
      });

      if (res.ok) {
        fetchHistory();
        alert("Analysis successfully saved to history logs!");
      } else {
        throw new Error("Database failed to save.");
      }
    } catch (err) {
      alert("Failed to save results. Backend db error.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between">
      {/* Header bar */}
      <header className="border-b border-slate-900 bg-slate-950/80 sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-brand-500/10 text-brand-400 rounded-xl">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-100 leading-none">AI Resume Analyzer</h1>
              <span className="text-[10px] text-slate-500">Student Career Accelerator</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Backend connection status */}
            <div className="flex items-center gap-2 text-xs">
              <span className={`w-2 h-2 rounded-full ${isBackendHealthy ? 'bg-emerald-500' : 'bg-rose-500'}`} />
              <span className="text-slate-400 hidden sm:inline">
                {isBackendHealthy ? 'API Connected' : 'API Offline'}
              </span>
              {!isBackendHealthy && (
                <button 
                  onClick={() => { checkBackendHealth(); setDemoMode(true); }}
                  className="px-2 py-0.5 bg-slate-900 hover:bg-slate-800 rounded border border-slate-800 text-[10px] text-brand-400"
                >
                  Enable Demo Mode
                </button>
              )}
            </div>

            {/* Navigation Tabs */}
            <nav className="flex items-center bg-slate-900/60 p-1 rounded-xl border border-slate-850">
              <button
                onClick={() => { setActiveTab('upload'); }}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  activeTab === 'upload' ? 'bg-brand-600 text-slate-100' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                Analyze
              </button>
              <button
                onClick={() => { fetchHistory(); setActiveTab('history'); }}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  activeTab === 'history' ? 'bg-brand-600 text-slate-100' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <History className="w-3.5 h-3.5" />
                History
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main view container */}
      <main className="max-w-6xl mx-auto px-4 py-8 flex-1 w-full space-y-6">
        {/* Offline Banner Warning */}
        {!isBackendHealthy && !demoMode && (
          <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-start gap-3 text-amber-300 text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Local API Connection Failed</p>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                The frontend could not reach the FastAPI backend on <code>localhost:8000</code>. Verify that your backend server is running, or toggle **Demo Mode** above to test the interactive client features with local mock data.
              </p>
            </div>
          </div>
        )}

        {/* Global Error message */}
        {error && (
          <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-start gap-3 text-rose-300 text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Error Encountered</p>
              <p className="text-xs text-slate-400 mt-1">{error}</p>
            </div>
          </div>
        )}

        {/* Active Tab rendering */}
        {activeTab === 'upload' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {/* Upload Area left side */}
            <div className="lg:col-span-2 space-y-6">
              <ResumeUpload
                onFileSelect={handleFileSelect}
                onFileClear={handleFileClear}
                selectedFile={selectedFile}
              />
              
              {isUploading && (
                <div className="glass-panel p-8 text-center text-slate-400 flex flex-col items-center gap-3">
                  <RefreshCw className="w-8 h-8 text-brand-400 animate-spin" />
                  <p className="text-sm font-medium">Extracting documents blocks & tagging vocabulary...</p>
                </div>
              )}

              {parsedData && !isUploading && (
                <ParsedResumeView parsedData={parsedData} />
              )}
            </div>

            {/* Job description input right side */}
            <div className="lg:col-span-1">
              <JobDescriptionInput
                value={jobDescription}
                onChange={setJobDescription}
                onSubmit={handleAnalyze}
                isLoading={isAnalyzing}
                isResumeUploaded={!!parsedData}
              />
            </div>
          </div>
        )}

        {activeTab === 'results' && scoreData && (
          <div className="space-y-8">
            {/* Header control */}
            <div className="flex justify-between items-center">
              <button
                onClick={() => setActiveTab('upload')}
                className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Upload
              </button>

              <button
                onClick={handleSaveResult}
                disabled={isSaving}
                className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-xs font-semibold rounded-xl text-slate-200 transition-colors"
              >
                <Save className="w-4 h-4 text-brand-400" />
                {isSaving ? 'Saving...' : 'Save Result'}
              </button>
            </div>

            {/* Dashboard Visualizer */}
            <ATSScoreDashboard scoreData={scoreData} />

            {/* Bullet point comparisons */}
            <LineByLineFeedback rewrittenLines={scoreData.rewritten_lines} />

            {/* Career helper blocks */}
            <CareerAccelerator
              projectRecommendations={scoreData.project_recommendations}
              courseworkTranslation={scoreData.coursework_translation}
              outreachDrafts={scoreData.outreach_drafts}
              coverLetter={scoreData.cover_letter}
            />
          </div>
        )}

        {activeTab === 'history' && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <Database className="w-5 h-5 text-brand-400" />
              Historical Optimization Logs
            </h3>
            
            <HistoryDashboard
              history={history}
              onSelectOldRun={(run) => {
                // If they select an old run, mock/simulate showing results
                // We'll populate some placeholder scoreData based on the history item
                setScoreData({
                  overall_score: run.overall_score,
                  skills_alignment_score: run.skills_alignment_score,
                  action_verb_score: run.action_verb_score,
                  quantifiable_impact_score: run.quantifiable_impact_score,
                  formatting_structure_score: run.formatting_structure_score,
                  matched_skills: ["Python", "SQL"],
                  missing_skills: ["Docker", "Kubernetes"],
                  weak_phrases: [],
                  missing_metrics_lines: [],
                  improvement_summary: "Historically loaded run. Detail views are read-only representation.",
                  section_feedback: {},
                  rewritten_lines: [],
                  project_recommendations: [],
                  coursework_translation: [],
                  outreach_drafts: {
                    linkedin_connection_note: "",
                    recruiter_cold_message: "",
                    internship_application_email: ""
                  },
                  cover_letter: "Selected old run Cover letter placeholder.",
                  next_steps: []
                });
                setActiveTab('results');
              }}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-600">
          <p>© 2026 AI Resume Analyzer for Students.</p>
          <div className="flex gap-4">
            <span className="hover:text-slate-400 transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 transition-colors cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 transition-colors cursor-pointer">GitHub Repository</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
