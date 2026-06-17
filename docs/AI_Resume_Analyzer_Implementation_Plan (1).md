# AI Resume Analyzer & Career Accelerator for Students  
## Implementation Plan in Token-Based Microtasks

**Project Title:** AI Resume Analyzer & Career Accelerator for Students  
**Document Version:** 1.0.0  
**Target Release:** Q3 2026  
**Build Style:** Token-based microtasks  
**Recommended Stack:** React.js + TypeScript + Tailwind CSS + FastAPI + Python + Pydantic + OpenAI/Gemini  

---

## Why This Implementation Plan Is Needed

A PRD explains **what the product should do**.

An implementation plan explains **how to build it step by step**.

This project has many parts: resume upload, PDF/DOCX parsing, ATS scoring, AI feedback, project recommendation, cover letter generation, and dashboard analytics.

So instead of building everything at once, we split the project into small tokens.  
Each token is one small task that can be completed, tested, and improved.

---

## How To Use This File

Use this file like a developer checklist.

You can give one token at a time to an AI coding tool such as:

- Cursor
- VS Code Copilot
- Lovable
- Bolt
- v0
- Replit
- Antigravity
- ChatGPT

Recommended method:

```text
Start with TOKEN_001.
Complete it fully.
Test it.
Then move to TOKEN_002.
Do not skip foundation tokens.
```

---

# MASTER PROJECT TOKEN

```text
PROJECT_TOKEN: AI_RESUME_ANALYZER_CAREER_ACCELERATOR
VERSION: 1.0.0
TARGET_USER: Students applying for internships and entry-level jobs
PRIMARY_GOAL: Analyze student resumes against job descriptions and give structured improvement feedback
CORE_MODULES:
1. Document Upload
2. Resume Text Extraction
3. Resume Section Detection
4. Skill Dictionary Tagging
5. ATS Scoring Engine
6. AI Feedback Engine
7. Line-by-Line Resume Improvement
8. Project Gap Finder
9. Coursework Translator
10. Outreach and Cover Letter Generator
11. Dashboard Analytics
```

---

# PHASE 0: Project Foundation

## TOKEN_001: Create Project Structure

```text
TOKEN_ID: TOKEN_001
TOKEN_NAME: CREATE_PROJECT_STRUCTURE
PHASE: Foundation
GOAL: Create the base folder structure for frontend and backend.

TASKS:
- Create root folder named ai-resume-analyzer
- Create frontend folder
- Create backend folder
- Create README.md
- Create .gitignore

EXPECTED_FOLDERS:
- frontend/
- backend/
- README.md
- .gitignore

ACCEPTANCE_CRITERIA:
- Project opens properly in VS Code
- Frontend and backend are clearly separated
- README.md exists
```

---

## TOKEN_002: Initialize Frontend

```text
TOKEN_ID: TOKEN_002
TOKEN_NAME: INITIALIZE_FRONTEND
PHASE: Foundation
GOAL: Create React + TypeScript frontend.

TASKS:
- Create React app with TypeScript
- Install Tailwind CSS
- Set up basic folder structure
- Create pages folder or route structure
- Add basic responsive layout

FRONTEND_STRUCTURE:
- src/
- src/components/
- src/pages/
- src/services/
- src/types/
- src/utils/

ACCEPTANCE_CRITERIA:
- Frontend starts using npm run dev
- Browser displays home page
- Tailwind CSS works
```

---

## TOKEN_003: Initialize Backend

```text
TOKEN_ID: TOKEN_003
TOKEN_NAME: INITIALIZE_BACKEND
PHASE: Foundation
GOAL: Create FastAPI backend.

TASKS:
- Create FastAPI application
- Create main.py
- Add CORS middleware
- Create health check endpoint

API_ENDPOINT:
GET /health

EXPECTED_RESPONSE:
{
  "status": "ok",
  "service": "AI Resume Analyzer API"
}

ACCEPTANCE_CRITERIA:
- Backend runs successfully
- /health returns correct JSON
```

---

## TOKEN_004: Create Environment Configuration

```text
TOKEN_ID: TOKEN_004
TOKEN_NAME: CREATE_ENV_CONFIG
PHASE: Foundation
GOAL: Store API keys and settings safely.

TASKS:
- Create .env file
- Add OPENAI_API_KEY or GEMINI_API_KEY
- Add MAX_FILE_SIZE_MB=5
- Add ALLOWED_FILE_TYPES=pdf,docx
- Create backend config loader

FILES:
- backend/.env
- backend/app/core/config.py

ACCEPTANCE_CRITERIA:
- API key is not hardcoded
- Backend can read environment variables
```

---

# PHASE 1: Round 1 - Core Document Parser MVP

## TOKEN_005: Build Resume Upload UI

```text
TOKEN_ID: TOKEN_005
TOKEN_NAME: BUILD_RESUME_UPLOAD_UI
PHASE: Document Processing
GOAL: Allow students to upload resume files.

TASKS:
- Create ResumeUpload component
- Accept only .pdf and .docx
- Show selected file name
- Show file size
- Add upload button
- Add basic validation message

VALIDATIONS:
- File type must be PDF or DOCX
- File size must be less than or equal to 5MB

COMPONENT:
ResumeUpload.tsx

ACCEPTANCE_CRITERIA:
- User can choose resume file
- Invalid file types are rejected
- File size validation works
```

---

## TOKEN_006: Create Resume Upload API

```text
TOKEN_ID: TOKEN_006
TOKEN_NAME: CREATE_RESUME_UPLOAD_API
PHASE: Document Processing
GOAL: Receive resume file in backend.

TASKS:
- Create POST /api/resume/upload
- Accept multipart/form-data
- Validate file extension
- Validate file size
- Return clean error codes

API_ENDPOINT:
POST /api/resume/upload

ERROR_CODES:
- INVALID_FILE_TYPE
- FILE_TOO_LARGE
- UNREADABLE_DOCUMENT_FORMAT

ACCEPTANCE_CRITERIA:
- Backend receives PDF and DOCX files
- Backend rejects unsupported formats
- Backend returns meaningful error response
```

---

## TOKEN_007: Extract Text From PDF

```text
TOKEN_ID: TOKEN_007
TOKEN_NAME: EXTRACT_TEXT_FROM_PDF
PHASE: Document Processing
GOAL: Extract readable text from PDF resume.

TASKS:
- Install pdfplumber
- Create extract_pdf_text function
- Extract text page by page
- Merge text into one clean string
- Handle unreadable PDFs

LIBRARY:
pdfplumber

FUNCTION:
extract_pdf_text(file_path: str) -> str

ACCEPTANCE_CRITERIA:
- Normal PDF text is extracted
- Empty PDF is handled safely
- Password-protected PDF returns UNREADABLE_DOCUMENT_FORMAT
```

---

## TOKEN_008: Extract Text From DOCX

```text
TOKEN_ID: TOKEN_008
TOKEN_NAME: EXTRACT_TEXT_FROM_DOCX
PHASE: Document Processing
GOAL: Extract readable text from DOCX resume.

TASKS:
- Install python-docx
- Extract paragraph text
- Extract table text
- Merge all text into one string
- Handle corrupted DOCX files

LIBRARY:
python-docx

FUNCTION:
extract_docx_text(file_path: str) -> str

ACCEPTANCE_CRITERIA:
- DOCX paragraph text is extracted
- DOCX table text is extracted
- Corrupted DOCX returns UNREADABLE_DOCUMENT_FORMAT
```

---

## TOKEN_009: Normalize Resume Text

```text
TOKEN_ID: TOKEN_009
TOKEN_NAME: NORMALIZE_RESUME_TEXT
PHASE: Document Processing
GOAL: Clean raw extracted resume text.

TASKS:
- Remove duplicate spaces
- Normalize line breaks
- Convert unusual bullets into standard bullets
- Remove unreadable symbols
- Preserve resume section headings

FUNCTION:
clean_resume_text(raw_text: str) -> str

ACCEPTANCE_CRITERIA:
- Resume text becomes readable
- Important headings are preserved
- Empty text is detected
```

---

## TOKEN_010: Detect Resume Sections

```text
TOKEN_ID: TOKEN_010
TOKEN_NAME: DETECT_RESUME_SECTIONS
PHASE: Document Processing
GOAL: Split resume text into meaningful sections.

TASKS:
- Detect Education section
- Detect Experience section
- Detect Projects section
- Detect Skills section
- Detect Certifications section
- Put unknown content into Miscellaneous

SECTION_KEYS:
- education
- experience
- projects
- skills
- certifications
- miscellaneous

FUNCTION:
detect_resume_sections(clean_text: str) -> dict

ACCEPTANCE_CRITERIA:
- Resume is split into section-wise JSON
- Missing sections return empty arrays
- Unknown content is not lost
```

---

## TOKEN_011: Create Parsed Resume Schema

```text
TOKEN_ID: TOKEN_011
TOKEN_NAME: CREATE_PARSED_RESUME_SCHEMA
PHASE: Document Processing
GOAL: Create strict backend response model.

TASKS:
- Create Pydantic model for parsed resume
- Add raw_text field
- Add sections field
- Add detected_skills field

SCHEMA_NAME:
ParsedResumeResponse

FIELDS:
- raw_text: string
- education: list[string]
- experience: list[string]
- projects: list[string]
- skills: list[string]
- certifications: list[string]
- miscellaneous: list[string]
- detected_skills: object

ACCEPTANCE_CRITERIA:
- API always returns predictable JSON
- Frontend can safely render response
```

---

## TOKEN_012: Build Skill Dictionary Tagger

```text
TOKEN_ID: TOKEN_012
TOKEN_NAME: BUILD_SKILL_DICTIONARY_TAGGER
PHASE: Document Processing
GOAL: Detect technical skills without using LLM.

TASKS:
- Create skill dictionary
- Match skills from resume text
- Categorize detected skills
- Avoid duplicate skill names

SKILL_CATEGORIES:
- programming_languages
- frontend
- backend
- databases
- cloud
- devops
- ai_ml
- tools
- soft_skills

EXAMPLES:
- Python
- Java
- JavaScript
- React
- FastAPI
- SQL
- Git
- Docker

ACCEPTANCE_CRITERIA:
- Common technical skills are detected
- Results are grouped by category
- LLM API is not called for this step
```

---

## TOKEN_013: Show Parsed Resume Result UI

```text
TOKEN_ID: TOKEN_013
TOKEN_NAME: SHOW_PARSED_RESUME_RESULT_UI
PHASE: Document Processing
GOAL: Display extracted resume details to the user.

TASKS:
- Show Education card
- Show Projects card
- Show Experience card
- Show Skills badges
- Show Raw Text collapsible section

COMPONENT:
ParsedResumeView.tsx

ACCEPTANCE_CRITERIA:
- User can clearly see extracted resume sections
- Skills are shown as badges
- UI does not break when a section is empty
```

---

# PHASE 2: Job Description Input System

## TOKEN_014: Build Job Description Input UI

```text
TOKEN_ID: TOKEN_014
TOKEN_NAME: BUILD_JOB_DESCRIPTION_INPUT_UI
PHASE: Job Description
GOAL: Allow user to paste target internship or job description.

TASKS:
- Create textarea input
- Add placeholder text
- Add character counter
- Add clear button
- Add analyze button

COMPONENT:
JobDescriptionInput.tsx

ACCEPTANCE_CRITERIA:
- User can paste job description
- Empty job description is not accepted
- UI is clean and readable
```

---

## TOKEN_015: Create Analysis Request Schema

```text
TOKEN_ID: TOKEN_015
TOKEN_NAME: CREATE_ANALYSIS_REQUEST_SCHEMA
PHASE: Job Description
GOAL: Send resume and job description together to backend.

TASKS:
- Create Pydantic request model
- Include resume raw text
- Include parsed resume sections
- Include detected skills
- Include job description text

SCHEMA_NAME:
AnalysisRequest

FIELDS:
- resume_text: string
- parsed_resume: object
- detected_skills: object
- job_description: string

ACCEPTANCE_CRITERIA:
- Backend accepts complete analysis request
- Missing resume text returns validation error
- Missing job description returns validation error
```

---

## TOKEN_016: Extract Job Description Keywords

```text
TOKEN_ID: TOKEN_016
TOKEN_NAME: EXTRACT_JOB_DESCRIPTION_KEYWORDS
PHASE: Job Description
GOAL: Detect important required skills from JD.

TASKS:
- Use same skill dictionary
- Extract required technical skills
- Extract soft skills
- Extract role keywords
- Remove duplicates

FUNCTION:
extract_jd_keywords(job_description: str) -> dict

ACCEPTANCE_CRITERIA:
- JD skills are detected
- Skills are categorized
- Output can be compared with resume skills
```

---

# PHASE 3: Round 2 - ATS Scoring Engine

## TOKEN_017: Calculate Skills Alignment Score

```text
TOKEN_ID: TOKEN_017
TOKEN_NAME: CALCULATE_SKILLS_ALIGNMENT_SCORE
PHASE: ATS Scoring
GOAL: Compare resume skills with JD skills.

TASKS:
- Compare resume detected skills with JD required skills
- Calculate matched skills
- Calculate missing skills
- Generate percentage score

FORMULA:
Skills Alignment = matched_required_skills / total_required_skills * 100

OUTPUT:
- skills_alignment_score
- matched_skills
- missing_skills

ACCEPTANCE_CRITERIA:
- Score is between 0 and 100
- Missing skills are listed clearly
```

---

## TOKEN_018: Calculate Action Verb Score

```text
TOKEN_ID: TOKEN_018
TOKEN_NAME: CALCULATE_ACTION_VERB_SCORE
PHASE: ATS Scoring
GOAL: Detect weak resume wording.

TASKS:
- Split resume into bullet lines
- Detect weak phrases
- Detect strong action verbs
- Calculate score based on strong wording percentage

WEAK_PHRASES:
- Responsible for
- Helped with
- Worked on
- Involved in
- Participated in
- Did
- Made

STRONG_VERBS:
- Built
- Developed
- Designed
- Implemented
- Optimized
- Automated
- Led
- Improved
- Analyzed

ACCEPTANCE_CRITERIA:
- Weak lines are detected
- Action verb score is generated
- Output helps line-by-line feedback module
```

---

## TOKEN_019: Calculate Quantifiable Impact Score

```text
TOKEN_ID: TOKEN_019
TOKEN_NAME: CALCULATE_QUANTIFIABLE_IMPACT_SCORE
PHASE: ATS Scoring
GOAL: Check whether resume contains measurable outcomes.

TASKS:
- Detect numbers
- Detect percentages
- Detect timeframes
- Detect user counts
- Detect performance metrics
- Flag lines without measurable impact

METRIC_EXAMPLES:
- 30%
- 2 weeks
- 500 users
- 10 students
- 3 modules
- 1.5 seconds

ACCEPTANCE_CRITERIA:
- Lines with metrics are identified
- Lines missing metrics are flagged
- Score is between 0 and 100
```

---

## TOKEN_020: Calculate Formatting Structure Score

```text
TOKEN_ID: TOKEN_020
TOKEN_NAME: CALCULATE_FORMATTING_STRUCTURE_SCORE
PHASE: ATS Scoring
GOAL: Check whether resume has expected sections.

TASKS:
- Check Education section
- Check Skills section
- Check Projects section
- Check Experience section
- Check Certifications section
- Give score based on available sections

IMPORTANT_SECTIONS:
- Education
- Skills
- Projects
- Experience

ACCEPTANCE_CRITERIA:
- Resume with key sections gets higher score
- Missing key sections reduce score
- Score is explainable
```

---

## TOKEN_021: Calculate Overall ATS Score

```text
TOKEN_ID: TOKEN_021
TOKEN_NAME: CALCULATE_OVERALL_ATS_SCORE
PHASE: ATS Scoring
GOAL: Generate final score from weighted sub-scores.

TASKS:
- Use Skills Alignment score
- Use Action Verbs score
- Use Quantifiable Impact score
- Use Formatting Structure score
- Apply weighted formula

FORMULA:
Overall Score =
(0.40 * Skills_Alignment) +
(0.20 * Action_Verbs) +
(0.30 * Quantifiable_Impact) +
(0.10 * Formatting_Structure)

OUTPUT:
- overall_score

ACCEPTANCE_CRITERIA:
- Final score is between 0 and 100
- Formula matches PRD exactly
```

---

## TOKEN_022: Create ATS Score Response Schema

```text
TOKEN_ID: TOKEN_022
TOKEN_NAME: CREATE_ATS_SCORE_RESPONSE_SCHEMA
PHASE: ATS Scoring
GOAL: Return scoring result in fixed JSON format.

TASKS:
- Create Pydantic response model
- Include overall score
- Include sub-scores
- Include matched skills
- Include missing skills
- Include improvement summary

SCHEMA_NAME:
ATSScoreResponse

FIELDS:
- overall_score
- skills_alignment_score
- action_verb_score
- quantifiable_impact_score
- formatting_structure_score
- matched_skills
- missing_skills
- weak_phrases
- missing_metrics_lines
- improvement_summary

ACCEPTANCE_CRITERIA:
- Frontend receives predictable JSON
- All numeric scores are valid
- Empty arrays are returned when no issue exists
```

---

## TOKEN_023: Build ATS Score Dashboard UI

```text
TOKEN_ID: TOKEN_023
TOKEN_NAME: BUILD_ATS_SCORE_DASHBOARD_UI
PHASE: ATS Scoring
GOAL: Display resume score visually.

TASKS:
- Create overall score card
- Create progress bars for sub-scores
- Show matched skills
- Show missing skills
- Show short improvement summary

COMPONENT:
ATSScoreDashboard.tsx

ACCEPTANCE_CRITERIA:
- User understands resume strength quickly
- Missing skills are easy to identify
- Score UI is responsive
```

---

# PHASE 4: LLM Feedback Engine

## TOKEN_024: Create LLM System Prompt File

```text
TOKEN_ID: TOKEN_024
TOKEN_NAME: CREATE_LLM_SYSTEM_PROMPT_FILE
PHASE: AI Feedback
GOAL: Store AI recruiter prompt separately.

TASKS:
- Create prompts folder
- Create resume_analyzer_prompt.py
- Store system prompt from PRD
- Keep prompt reusable
- Do not hardcode prompt inside API route

FILE:
backend/app/prompts/resume_analyzer_prompt.py

ACCEPTANCE_CRITERIA:
- Prompt can be imported by AI service
- Prompt is easy to update
```

---

## TOKEN_025: Create LLM JSON Schema

```text
TOKEN_ID: TOKEN_025
TOKEN_NAME: CREATE_LLM_JSON_SCHEMA
PHASE: AI Feedback
GOAL: Force AI response into strict JSON structure.

TASKS:
- Create JSON schema file
- Define required fields
- Define field types
- Prevent random conversational output

FILE:
backend/app/schemas/ai_feedback_schema.py

REQUIRED_FIELDS:
- summary
- resume_score
- section_feedback
- weak_lines
- rewritten_lines
- missing_skills
- project_recommendations
- coursework_translation
- outreach_drafts
- cover_letter
- next_steps

ACCEPTANCE_CRITERIA:
- LLM output has fixed structure
- Frontend can render response safely
```

---

## TOKEN_026: Create AI Service Client

```text
TOKEN_ID: TOKEN_026
TOKEN_NAME: CREATE_AI_SERVICE_CLIENT
PHASE: AI Feedback
GOAL: Connect backend with OpenAI or Gemini.

TASKS:
- Create ai_service.py
- Load API key from environment
- Send resume text and job description
- Request structured JSON response
- Handle timeout errors

FUNCTION:
analyze_resume_with_ai(resume_text: str, job_description: str) -> dict

ACCEPTANCE_CRITERIA:
- Backend can call LLM API
- Valid structured response is received
- API key is not exposed
```

---

## TOKEN_027: Validate LLM Response

```text
TOKEN_ID: TOKEN_027
TOKEN_NAME: VALIDATE_LLM_RESPONSE
PHASE: AI Feedback
GOAL: Prevent broken AI JSON from reaching frontend.

TASKS:
- Validate LLM response using Pydantic
- Retry once if validation fails
- Return safe error if still invalid
- Track JSON parsing success rate

ERROR_CODE:
INVALID_LLM_JSON_RESPONSE

TARGET_KPI:
JSON parsing success rate >= 99.5%

ACCEPTANCE_CRITERIA:
- Invalid JSON does not crash the app
- Frontend receives safe error message
- Valid output is stored and returned
```

---

# PHASE 5: Line-by-Line Resume Improvement

## TOKEN_028: Detect Weak Resume Lines

```text
TOKEN_ID: TOKEN_028
TOKEN_NAME: DETECT_WEAK_RESUME_LINES
PHASE: Resume Improvement
GOAL: Find resume lines that need improvement.

TASKS:
- Split resume into bullet lines
- Detect weak phrases
- Detect passive voice indicators
- Detect lines without metrics
- Detect vague project descriptions

OUTPUT:
- flagged_lines

ACCEPTANCE_CRITERIA:
- Weak lines are identified
- Reason for each flag is included
```

---

## TOKEN_029: Generate Rewrite Suggestions

```text
TOKEN_ID: TOKEN_029
TOKEN_NAME: GENERATE_REWRITE_SUGGESTIONS
PHASE: Resume Improvement
GOAL: Give stronger replacement bullet points.

TASKS:
- Generate one rewrite per weak line
- Use strong action verbs
- Add placeholders for missing metrics
- Keep student context in mind

EXAMPLE:
OLD_LINE:
Responsible for maintaining code

NEW_LINE:
Optimized codebase reliability by resolving [X] bugs and improving runtime performance by [Y]%.

ACCEPTANCE_CRITERIA:
- Every weak line has one improved version
- Missing metrics use placeholders like [X], [Y], or [N]
- Suggestions are simple and professional
```

---

## TOKEN_030: Build Line Feedback UI

```text
TOKEN_ID: TOKEN_030
TOKEN_NAME: BUILD_LINE_FEEDBACK_UI
PHASE: Resume Improvement
GOAL: Show original line and improved line together.

TASKS:
- Create comparison cards
- Left side: original line
- Right side: improved line
- Show reason for improvement
- Add copy button for improved line

COMPONENT:
LineByLineFeedback.tsx

ACCEPTANCE_CRITERIA:
- User can compare old and new line
- User can copy improved bullet
- UI is beginner-friendly
```

---

# PHASE 6: Round 3 - Student Career Accelerator

## TOKEN_031: Build Project Gap Finder

```text
TOKEN_ID: TOKEN_031
TOKEN_NAME: BUILD_PROJECT_GAP_FINDER
PHASE: Career Accelerator
GOAL: Recommend projects for missing job skills.

TASKS:
- Compare JD skills with resume skills
- Identify top missing skills
- Generate 1 or 2 tailored project ideas
- Include implementation details

EACH_PROJECT_SHOULD_INCLUDE:
- title
- target_missing_skill
- problem_statement
- tech_stack
- core_features
- implementation_steps
- resume_bullet_after_completion

ACCEPTANCE_CRITERIA:
- Missing skills convert into useful project ideas
- Project is realistic for a student
- Resume bullet is included
```

---

## TOKEN_032: Build Coursework Translator

```text
TOKEN_ID: TOKEN_032
TOKEN_NAME: BUILD_COURSEWORK_TRANSLATOR
PHASE: Career Accelerator
GOAL: Convert academic course names into industry-friendly skill tags.

TASKS:
- Detect coursework section
- Identify academic terms
- Convert course names into skill tags
- Return readable career-focused labels

EXAMPLE:
INPUT:
CS 4400

OUTPUT:
Relational Database Management Systems, Advanced SQL Query Optimization

ACCEPTANCE_CRITERIA:
- Academic course names become understandable
- Recruiter-friendly keywords are generated
```

---

## TOKEN_033: Build Outreach Auto-Draft

```text
TOKEN_ID: TOKEN_033
TOKEN_NAME: BUILD_OUTREACH_AUTO_DRAFT
PHASE: Career Accelerator
GOAL: Generate professional messages for networking.

TASKS:
- Use resume summary
- Use target job description
- Generate LinkedIn message
- Generate recruiter cold email
- Generate internship application short note

OUTPUT_VARIANTS:
- linkedin_connection_note
- recruiter_cold_message
- internship_application_email

ACCEPTANCE_CRITERIA:
- Messages are short and professional
- Messages match the target role
- User can copy and use them
```

---

## TOKEN_034: Build Cover Letter Generator

```text
TOKEN_ID: TOKEN_034
TOKEN_NAME: BUILD_COVER_LETTER_GENERATOR
PHASE: Career Accelerator
GOAL: Generate student-friendly cover letter.

TASKS:
- Use resume details
- Use job description
- Mention matched skills
- Mention relevant projects
- Keep tone professional and clear

OUTPUT:
- personalized_cover_letter

ACCEPTANCE_CRITERIA:
- Cover letter is role-specific
- Cover letter does not sound generic
- Student experience is presented confidently
```

---

# PHASE 7: Dashboard and Analytics

## TOKEN_035: Create Analysis History Model

```text
TOKEN_ID: TOKEN_035
TOKEN_NAME: CREATE_ANALYSIS_HISTORY_MODEL
PHASE: Dashboard Analytics
GOAL: Save previous resume analysis results.

TASKS:
- Create database model
- Store resume filename
- Store target job title
- Store overall score
- Store sub-scores
- Store created timestamp

MODEL_FIELDS:
- id
- user_id
- resume_filename
- job_title
- overall_score
- skills_alignment_score
- action_verb_score
- quantifiable_impact_score
- formatting_structure_score
- created_at

ACCEPTANCE_CRITERIA:
- Each analysis result can be saved
- User can track old attempts
```

---

## TOKEN_036: Save Analysis Result

```text
TOKEN_ID: TOKEN_036
TOKEN_NAME: SAVE_ANALYSIS_RESULT
PHASE: Dashboard Analytics
GOAL: Persist scoring results after analysis.

TASKS:
- Save ATS score
- Save AI feedback summary
- Save missing skills
- Save timestamp
- Link result to user/session

API_ENDPOINT:
POST /api/analysis/save

ACCEPTANCE_CRITERIA:
- Analysis result is saved successfully
- Duplicate saves are avoided
```

---

## TOKEN_037: Build History Dashboard

```text
TOKEN_ID: TOKEN_037
TOKEN_NAME: BUILD_HISTORY_DASHBOARD
PHASE: Dashboard Analytics
GOAL: Show user's resume improvement over time.

TASKS:
- Show previous scores
- Show latest score
- Show score improvement delta
- Show missing skill trends
- Show recent analysis cards

COMPONENT:
HistoryDashboard.tsx

ACCEPTANCE_CRITERIA:
- User can see progress
- Score improvement is visible
- Dashboard motivates user to improve
```

---

## TOKEN_038: Build Chart Widgets

```text
TOKEN_ID: TOKEN_038
TOKEN_NAME: BUILD_CHART_WIDGETS
PHASE: Dashboard Analytics
GOAL: Visualize resume performance.

TASKS:
- Add score trend chart
- Add skill alignment progress bars
- Add missing skills chart
- Add score breakdown section

COMPONENT:
AnalyticsCharts.tsx

CHART_TYPES:
- Progress bar
- Line chart
- Bar chart
- Radar chart optional

ACCEPTANCE_CRITERIA:
- Charts clearly show performance
- Charts use structured backend data
```

---

# PHASE 8: Error Handling and Security

## TOKEN_039: Implement File Validation Errors

```text
TOKEN_ID: TOKEN_039
TOKEN_NAME: IMPLEMENT_FILE_VALIDATION_ERRORS
PHASE: Error Handling
GOAL: Handle bad uploads safely.

TASKS:
- Reject unsupported file types
- Reject files above 5MB
- Reject empty files
- Reject unreadable files
- Return consistent JSON errors

ERROR_RESPONSE_FORMAT:
{
  "error": true,
  "code": "ERROR_CODE",
  "message": "Human readable message"
}

ERROR_CODES:
- INVALID_FILE_TYPE
- FILE_TOO_LARGE
- EMPTY_FILE
- UNREADABLE_DOCUMENT_FORMAT

ACCEPTANCE_CRITERIA:
- User receives clear error message
- Backend does not crash
```

---

## TOKEN_040: Implement API Error Handling

```text
TOKEN_ID: TOKEN_040
TOKEN_NAME: IMPLEMENT_API_ERROR_HANDLING
PHASE: Error Handling
GOAL: Prevent frontend and backend crashes.

TASKS:
- Handle LLM timeout
- Handle invalid JSON
- Handle missing resume text
- Handle missing job description
- Handle server errors

ERROR_CODES:
- LLM_TIMEOUT
- INVALID_LLM_JSON_RESPONSE
- MISSING_RESUME_TEXT
- MISSING_JOB_DESCRIPTION
- INTERNAL_SERVER_ERROR

ACCEPTANCE_CRITERIA:
- App fails gracefully
- User sees understandable message
- Developer can debug from error code
```

---

## TOKEN_041: Add Basic Rate Limiting

```text
TOKEN_ID: TOKEN_041
TOKEN_NAME: ADD_BASIC_RATE_LIMITING
PHASE: Security
GOAL: Protect LLM cost and backend stability.

TASKS:
- Limit number of analyses per session/user
- Add cooldown for repeated requests
- Return rate limit error when exceeded

ERROR_CODE:
RATE_LIMIT_EXCEEDED

ACCEPTANCE_CRITERIA:
- Backend prevents unlimited API calls
- User receives clear limit message
```

---

## TOKEN_042: Remove Sensitive Logging

```text
TOKEN_ID: TOKEN_042
TOKEN_NAME: REMOVE_SENSITIVE_LOGGING
PHASE: Security
GOAL: Protect private resume content.

TASKS:
- Do not log full resume text
- Do not log API keys
- Do not log personal email/phone from resume
- Log only request status and error codes

SAFE_LOG_EXAMPLES:
- request_id
- endpoint
- status_code
- error_code
- processing_time_ms

ACCEPTANCE_CRITERIA:
- Private resume content is not stored in logs
- API keys are never exposed
```

---

# PHASE 9: Testing

## TOKEN_043: Test Resume Text Extraction

```text
TOKEN_ID: TOKEN_043
TOKEN_NAME: TEST_RESUME_TEXT_EXTRACTION
PHASE: Testing
GOAL: Verify PDF and DOCX parsing.

TEST_CASES:
- Normal PDF resume
- Normal DOCX resume
- Empty PDF
- Corrupted DOCX
- Password-protected PDF
- File above 5MB

ACCEPTANCE_CRITERIA:
- Valid files extract text
- Invalid files return correct error
```

---

## TOKEN_044: Test ATS Scoring Formula

```text
TOKEN_ID: TOKEN_044
TOKEN_NAME: TEST_ATS_SCORING_FORMULA
PHASE: Testing
GOAL: Confirm scoring formula works correctly.

TESTS:
- Skills alignment calculation
- Action verb scoring
- Quantifiable impact scoring
- Formatting structure scoring
- Overall weighted score

FORMULA_TO_TEST:
Overall Score =
(0.40 * Skills_Alignment) +
(0.20 * Action_Verbs) +
(0.30 * Quantifiable_Impact) +
(0.10 * Formatting_Structure)

ACCEPTANCE_CRITERIA:
- Final score calculation is accurate
- Score always stays within 0 to 100
```

---

## TOKEN_045: Test LLM JSON Validation

```text
TOKEN_ID: TOKEN_045
TOKEN_NAME: TEST_LLM_JSON_VALIDATION
PHASE: Testing
GOAL: Ensure AI output is safe and parseable.

TEST_CASES:
- Valid JSON response
- Missing required field
- Invalid data type
- Broken JSON string
- Extra conversational text

ACCEPTANCE_CRITERIA:
- Valid JSON passes
- Invalid JSON fails safely
- Retry logic works
```

---

## TOKEN_046: Test Complete User Flow

```text
TOKEN_ID: TOKEN_046
TOKEN_NAME: TEST_COMPLETE_USER_FLOW
PHASE: Testing
GOAL: Test full student journey.

USER_FLOW:
1. Open website
2. Upload resume
3. Paste job description
4. Click analyze
5. View ATS score
6. View missing skills
7. View line-by-line feedback
8. View project recommendations
9. Generate outreach draft
10. Save analysis

ACCEPTANCE_CRITERIA:
- Full flow works without crash
- User understands results
- Final analysis is useful
```

---

# PHASE 10: Deployment Preparation

## TOKEN_047: Create README Documentation

```text
TOKEN_ID: TOKEN_047
TOKEN_NAME: CREATE_README_DOCUMENTATION
PHASE: Deployment
GOAL: Make project understandable for GitHub and portfolio.

TASKS:
- Add project overview
- Add problem statement
- Add features
- Add tech stack
- Add setup instructions
- Add API documentation
- Add screenshots section
- Add future scope

ACCEPTANCE_CRITERIA:
- Another developer can run the project
- README looks portfolio-ready
```

---

## TOKEN_048: Prepare Frontend Deployment

```text
TOKEN_ID: TOKEN_048
TOKEN_NAME: PREPARE_FRONTEND_DEPLOYMENT
PHASE: Deployment
GOAL: Deploy frontend publicly.

TASKS:
- Run production build
- Fix build errors
- Add environment variables
- Deploy to Vercel or Netlify

COMMAND:
npm run build

ACCEPTANCE_CRITERIA:
- Frontend builds successfully
- Website opens from live URL
```

---

## TOKEN_049: Prepare Backend Deployment

```text
TOKEN_ID: TOKEN_049
TOKEN_NAME: PREPARE_BACKEND_DEPLOYMENT
PHASE: Deployment
GOAL: Deploy FastAPI backend publicly.

TASKS:
- Create requirements.txt
- Add production start command
- Add CORS production frontend URL
- Deploy to Render, Railway, or Fly.io
- Add environment variables on hosting platform

START_COMMAND:
uvicorn app.main:app --host 0.0.0.0 --port $PORT

ACCEPTANCE_CRITERIA:
- Backend API is live
- /health endpoint works publicly
- Frontend can call backend
```

---

## TOKEN_050: Prepare Final Product Demo

```text
TOKEN_ID: TOKEN_050
TOKEN_NAME: PREPARE_FINAL_PRODUCT_DEMO
PHASE: Deployment
GOAL: Make project ready for portfolio, GitHub, and LinkedIn.

TASKS:
- Record product walkthrough
- Show resume upload
- Show ATS score
- Show missing skills
- Show AI rewrites
- Show project recommendation
- Show dashboard analytics
- Add screenshots to README

DEMO_STRUCTURE:
1. Problem
2. Product Solution
3. Upload Resume
4. Paste Job Description
5. Analyze
6. Results
7. Career Accelerator Features
8. Future Scope

ACCEPTANCE_CRITERIA:
- Demo clearly explains product value
- Project can be shown on resume
- Project can be posted on LinkedIn
```

---

# Recommended Beginner Build Order

If you are building this as a student project, follow this order:

```text
STEP_01: Build frontend upload page
STEP_02: Build FastAPI upload endpoint
STEP_03: Extract text from PDF
STEP_04: Extract text from DOCX
STEP_05: Detect resume sections
STEP_06: Detect resume skills using dictionary
STEP_07: Add job description input
STEP_08: Build ATS scoring formula
STEP_09: Show score in frontend
STEP_10: Add line-by-line weak phrase detection
STEP_11: Add AI feedback with strict JSON schema
STEP_12: Add project gap finder
STEP_13: Add coursework translator
STEP_14: Add outreach draft generator
STEP_15: Add dashboard analytics
STEP_16: Add testing
STEP_17: Deploy frontend and backend
STEP_18: Prepare GitHub README and demo
```

---

# Minimum Viable Product Scope

For the first working version, build only these tokens:

```text
MVP_TOKENS:
- TOKEN_001: CREATE_PROJECT_STRUCTURE
- TOKEN_002: INITIALIZE_FRONTEND
- TOKEN_003: INITIALIZE_BACKEND
- TOKEN_005: BUILD_RESUME_UPLOAD_UI
- TOKEN_006: CREATE_RESUME_UPLOAD_API
- TOKEN_007: EXTRACT_TEXT_FROM_PDF
- TOKEN_008: EXTRACT_TEXT_FROM_DOCX
- TOKEN_009: NORMALIZE_RESUME_TEXT
- TOKEN_010: DETECT_RESUME_SECTIONS
- TOKEN_012: BUILD_SKILL_DICTIONARY_TAGGER
- TOKEN_014: BUILD_JOB_DESCRIPTION_INPUT_UI
- TOKEN_017: CALCULATE_SKILLS_ALIGNMENT_SCORE
- TOKEN_021: CALCULATE_OVERALL_ATS_SCORE
- TOKEN_023: BUILD_ATS_SCORE_DASHBOARD_UI
```

---

# Important Engineering Notes

## 1. Do Not Call AI For Everything

Use normal Python logic first for:

- File validation
- Text extraction
- Section detection
- Skill dictionary matching
- Basic scoring formula

Use AI only for:

- Deep feedback
- Rewrite suggestions
- Project recommendations
- Cover letter
- Outreach messages

This reduces cost and improves speed.

---

## 2. Keep JSON Strict

The PRD says JSON parsing success rate must be greater than or equal to 99.5%.

So always:

- Use Pydantic models
- Validate LLM responses
- Avoid free-text AI output
- Return predictable fields to frontend

---

## 3. Build Like a Real Product

Every feature should have:

```text
Input
Processing
Output
Error Handling
Acceptance Criteria
```

That is how professional software teams build stable products.

---

# Final Learning Outcome

After completing this project, you will learn:

- React frontend development
- TypeScript component design
- Tailwind CSS UI building
- FastAPI backend development
- File upload handling
- PDF and DOCX parsing
- Resume section extraction
- ATS scoring logic
- AI structured output handling
- JSON schema validation
- Dashboard analytics
- Full-stack deployment

This is a strong portfolio project for a future software engineer.
