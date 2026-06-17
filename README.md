# AI Resume Analyzer & Career Accelerator for Students

This application is an intelligent career accelerator designed to help university students optimize their resumes for Applicant Tracking Systems (ATS) and professional recruiter review. It features layout-aware parsing, dictionary skill extraction, deterministic metric scoring, and structured generative feedback using Google Gemini.

---

## Key Features

1. **Document Processing**: Drag-and-drop resume upload supporting PDF and DOCX up to 5MB. Parses files layout-aware, separating text blocks (Education, Experience, Projects, Skills) and running dictionary-based tech skill tag mapping.
2. **ATS Scoring Engine**: Deterministic calculation based on weighted metrics:
   - **Skills Alignment (40%)**: Compares profile keywords with target job description keywords.
   - **Action Verbs (20%)**: Checks for active vs weak phrasing.
   - **Quantifiable Impact (30%)**: Verifies presence of numbers/percentages (filtering out dates/years).
   - **Formatting Structure (10%)**: Checks presence of key sections (Education, Skills, Experience, Projects).
3. **AI Feedback Critique (Gemini)**: Generates structured reviews, line-by-line rewrite comparisons, network outreach drafts (LinkedIn, Email), cover letter drafts, and next steps checklists.
4. **History Dashboard**: Local SQLite analytics logging attempt progressions and score deltas over time.

---

## Technical Stack

- **Frontend**: React.js, TypeScript, Tailwind CSS, Vite.
- **Backend**: Python 3.11+, FastAPI framework, SQLite database, SQLAlchemy.
- **Libraries**: `pdfplumber` (PDF layout-aware mining), `python-docx` (Word paragraph/table mining), `pydantic` (schema verification), `google-generativeai` (Gemini structured json API).

---

## Getting Started

### Backend Setup
1. Open a terminal inside the backend directory:
   ```bash
   cd backend/
   ```
2. Activate the python virtual environment:
   ```bash
   # On Windows (PowerShell)
   .\venv\Scripts\Activate.ps1
   # On Linux/macOS
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Create your `.env` configuration file in `backend/.env`:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   MAX_FILE_SIZE_MB=5
   ALLOWED_FILE_TYPES=pdf,docx
   ```
5. Launch the FastAPI development server:
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```
   The API will start running at `http://127.0.0.1:8000`. Query `/health` to verify status.

### Frontend Setup
1. Open a terminal inside the frontend directory:
   ```bash
   cd frontend/
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Launch the Vite development server:
   ```bash
   npm run dev
   ```
   The website will run at `http://localhost:5173`.

---

## Offline / Demo Mode

If you do not have a Gemini API key or want to preview the dashboard features without establishing a live connection, click **"Enable Demo Mode"** in the top navigation bar. This bypasses the LLM network requests and populates the dashboard with realistic, mock-parsed data and resume rewrites.
