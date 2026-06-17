# Product Requirement Document (PRD)

## Project Title: AI Resume Analyzer & Career Accelerator for Students
**Document Version:** 1.0.0  
**Target Release Date:** Q3 2026  
**Document Owner:** Product Management Team  

---

## 1. Executive Summary & Project Vision

### 1.1 Objective
The **AI Resume Analyzer for Students** is an intelligent, automated platform built to bridge the gap between academic environments and professional industry standards. Traditional Application Tracking Systems (ATS) reject early-career applicants due to a lack of professional history. This product focuses on optimizing student-specific content—transforming coursework, academic projects, and extracurriculars into highly marketable industry credentials.

### 1.2 Target Audience
* **Primary User:** University, college, and boot camp students seeking internships and entry-level positions.
* **Secondary User:** University career services departments looking to automate initial resume screening and scaling feedback workflows.

### 1.3 Key Metrics for Success (KPIs)
* **User Engagement:** Resume uploads per user session.
* **Optimization Success:** The delta increase between a user's initial resume score and their revised version score.
* **System Integrity:** JSON parsing success rate >= 99.5% from the LLM endpoint.
* **Performance:** Average text extraction and AI scoring response time <= 4.5 seconds.

---

## 2. Phased Roadmap & Implementation Scope

The platform will launch over three distinct phases to ensure strict product validation and technological scaling.

* **Round 1: Core Document Parser (The Baseline MVP)**
    * *Objective:* Robust document ingestion and text mining.
    * *Functional Scope:* Multi-format document uploads (PDF, DOCX), layout-aware structural text parsing, algorithmic identification of key resume blocks (Education, Experience, Projects, Skills), and dictionary-based keyword and hard-skill tagging.
* **Round 2: AI Screener & Feedback Engine (The "Smart" Layer)**
    * *Objective:* Deep contextual critique and optimization alignment.
    * *Functional Scope:* Comparative scoring against targeted Job Descriptions (JD), weak wording, behavioral voice, and action-verb checking, automatic quantification analysis (identifying lines missing metrics), and strict structured data generation for frontend UI rendering.
* **Round 3: The Student Career Accelerator (Advanced Suite)**
    * *Objective:* Proactive skill-gap mitigation and application enablement.
    * *Functional Scope:* Algorithmic project recommendation to patch missing technical proficiencies, abstract coursework-to-skill normalization engine, automated personalized cover letter and cold outreach generation, and unified data visualization dashboard tracking performance analytics.

---

## 3. Comprehensive Feature Specifications

### 3.1 Document Processing Module (Round 1)
* **Functional Requirements:**
    * The system must accept `.pdf` and `.docx` file attachments up to a maximum file size of 5MB.
    * The parser must split unstructured string layouts into explicit objects mapping text fragments to categorized areas (`education`, `experience`, `projects`, `skills`, `miscellaneous`).
    * The backend must support an initial dictionary lookup of technical vocabulary to identify core tools without calling the LLM API layer, reducing runtime costs.
* **Error Handling:**
    * If a file is password protected or unreadable, throw Error 422: `UNREADABLE_DOCUMENT_FORMAT`.

### 3.2 Automated ATS Scoring & Match Algorithm (Round 2)
* **Functional Requirements:**
    * The system must compute a dynamic overall metric scaled from 0 to 100 based on weighted metrics across distinct sub-categories:
        
        `Overall Score = (0.40 * Skills_Alignment) + (0.20 * Action_Verbs) + (0.30 * Quantifiable_Impact) + (0.10 * Formatting_Structure)`

### 3.3 Line-by-Line Improvement Pipeline (Round 2)
* **Functional Requirements:**
    * The engine must scan the input text and extract weak phrases that omit direct output verification or use passive voice (e.g., *"Responsible for maintaining code"*).
    * Every flagged item must be returned with an alternative string block showing a clear rewrite option alongside placeholder indicators for missing metric data (e.g., *"Optimized codebase execution efficiency, resulting in a [X]% decrease in runtime latency"*).

### 3.4 Student-Centric Bridge Systems (Round 3)
* **Functional Requirements:**
    * **Project Gap Finder:** If the target Job Description dictates operational knowledge of specific ecosystems (e.g., Kubernetes, Apache Kafka) missing from the parsed profile, the engine must auto-generate 1 or 2 tailored project specifications detailed with reference implementation parameters.
    * **Coursework Translator:** Convert cryptic academic terminology (e.g., *"CS 4400"*) into transparent operational market tags (e.g., *"Relational Database Management Systems, Advanced SQL Query Optimization"*).
    * **Outreach Auto-Draft:** Dynamically create professional introductory scripts matching the targeted vacancy for LinkedIn networking or cold recruitment channels.

---

## 4. Architectural Design & Technical Stack

* **Frontend Tier:** React.js, Tailwind CSS, TypeScript. Interactive chart widgets (such as skill-matrix webs or alignment progress bars) mapping extracted data structures.
* **Backend Tier:** Python 3.11+, FastAPI web framework. Libraries: `pdfplumber` (layout-aware text extraction), `python-docx` (XML element mining), `pydantic` (strict payload schema verification).
* **AI Integration Tier:** OpenAI GPT-4o API or Google Gemini 1.5 Pro. Native JSON Schema validation using SDK-level structured output parameters to eliminate string formatting variations.

---

## 5. Technical Specifications: System Prompt & Data Schema

### 5.1 LLM Infrastructure System Prompt

```text
You are an expert Technical Recruiter, ATS (Applicant Tracking System) Optimization Engineer, and Career Coach specializing in helping university students break into the competitive job market. 

Your task is to critically analyze a student's [RESUME_TEXT] against a specific [JOB_DESCRIPTION] and provide structured, highly actionable feedback.

### EVALUATION CRITERIA:
1. Skills Alignment: Check if technical frameworks, programming languages, methodologies, and soft skills mentioned in the job description appear in the resume.
2. Action Verbs: Identify weak phrases (e.g., "Responsible for," "Helped with," "Worked on") and replace them with strong, industry-standard action verbs (e.g., "Spearheaded," "Architected," "Optimized").
3. Quantifiable Impact: Evaluate whether the student lists simple task descriptions or actual outcomes. Look for numbers, percentages, timeframes, or scale ($ values, user counts, performance speeds).
4. Student Context: Keep in mind the user is a student. If they lack professional experience, evaluate their academic projects and extracurriculars with the same rigor, providing guidance on how to make academic work sound professional.

### OUTPUT FORMAT INSTRUCTIONS:
- You must output your analysis as a single, valid JSON object that strictly adheres to the provided JSON Schema.
- Do NOT include any conversational introduction, filler words, or concluding text.
- Output ONLY the raw JSON string. Do not wrap the JSON object in markdown code blocks.
- Ensure all string values are properly escaped to prevent parsing failures.