import json
import logging
import re
from typing import Dict, Any, List
import google.generativeai as genai
from app.core.config import settings
from app.schemas.ai_feedback_schema import AIFeedbackResponse, RewrittenLineDetail, ProjectRecommendation, CourseworkTranslation, OutreachDrafts
from app.prompts.resume_analyzer_prompt import SYSTEM_PROMPT

logger = logging.getLogger("ai_service")

# Configure GenAI
if settings.GEMINI_API_KEY:
    genai.configure(api_key=settings.GEMINI_API_KEY)

def generate_mock_feedback(resume_text: str, job_description: str) -> Dict[str, Any]:
    """
    Generates highly contextual mock feedback matching the AIFeedbackResponse schema.
    Used when GEMINI_API_KEY is not configured.
    """
    # Simple extraction of candidates details from resume text
    name = "Student"
    email_match = re.search(r'[\w\.-]+@[\w\.-]+\.\w+', resume_text)
    email = email_match.group(0) if email_match else "student@university.edu"
    
    # Try to grab the first line of resume for Name
    lines = [l.strip() for l in resume_text.split('\n') if l.strip()]
    if lines and len(lines[0]) < 30:
        name = lines[0]

    # Simple keyword match to generate missing skills
    from app.services.parser import tag_skills_from_text
    resume_skills = tag_skills_from_text(resume_text)
    jd_skills = tag_skills_from_text(job_description)
    
    flat_resume = {s.lower() for cat in resume_skills.values() for s in cat}
    flat_jd = {s.lower() for cat in jd_skills.values() for s in cat}
    missing = flat_jd.difference(flat_resume)
    
    missing_list = []
    for cat in jd_skills:
        for val in jd_skills[cat]:
            if val.lower() in missing:
                missing_list.append(val)
    if not missing_list:
        missing_list = ["Docker", "Kubernetes", "AWS", "CI/CD"]

    # Pull out some lines that look like resume bullets to rewrite
    weak_lines = []
    for line in resume_text.split('\n'):
        line_clean = line.strip().lstrip('-*•').strip()
        if len(line_clean) > 20 and any(w in line_clean.lower() for w in ["responsible", "worked on", "helped", "handled"]):
            weak_lines.append(line_clean)
            if len(weak_lines) >= 3:
                break
                
    if not weak_lines:
        weak_lines = [
            "Responsible for writing python scripts",
            "Worked on the frontend part of the website",
            "Helped with database migration"
        ]

    # Generate rewrites
    rewritten_details = []
    for idx, old in enumerate(weak_lines):
        if "python" in old.lower() or idx == 0:
            new_line = "Engineered automated Python data ingestion pipelines, reducing processing times by [X]% and increasing reliability."
            reason = "Replaced passive 'Responsible for' with active verb 'Engineered' and added a placeholder for metric measurement."
        elif "frontend" in old.lower() or idx == 1:
            new_line = "Architected responsive React TypeScript pages using Tailwind CSS, enhancing user retention metrics by [Y]%."
            reason = "Used industry-standard active verb 'Architected' and established quantifiable outcome metrics."
        else:
            new_line = "Optimized relational database schema and migrated SQL scripts, improving query latency by [Z]ms."
            reason = "Replaced weak phrasing with 'Optimized' and specified concrete database performance metrics."
            
        rewritten_details.append(
            RewrittenLineDetail(
                old_line=old,
                new_line=new_line,
                reason=reason
            )
        )

    # Generate coursework translations
    coursework = []
    if "cs" in resume_text.lower():
        coursework.append(CourseworkTranslation(course_name="CS 4400", market_tags="Relational Database Management Systems, Advanced SQL Query Optimization"))
        coursework.append(CourseworkTranslation(course_name="CS 3251", market_tags="Computer Networks, Distributed Systems Protocols, Socket Programming"))
    else:
        coursework.append(CourseworkTranslation(course_name="CS 101", market_tags="Object-Oriented Programming, Data Structures & Algorithmic Complexity"))

    # Recommendations
    rec_skill = missing_list[0] if missing_list else "Docker"
    project_recs = [
        ProjectRecommendation(
            title=f"Full-Stack Cloud Deployment Engine",
            target_missing_skill=rec_skill,
            problem_statement=f"Students often lack practical deployment understanding. Develop a containerized web application addressing the missing skill: {rec_skill}.",
            tech_stack=f"React, FastAPI, SQLite, {rec_skill}",
            core_features=[
                "User authentication & session management",
                "Automated CI/CD build scripts",
                "Containerized health dashboard"
            ],
            implementation_steps=[
                f"Initialize React frontend and FastAPI backend.",
                f"Write a Dockerfile to package the services.",
                f"Integrate {rec_skill} configurations to orchestrate deployments."
            ],
            resume_bullet_after_completion=f"Developed containerized full-stack architecture using Docker and deployed using {rec_skill}, cutting cloud hosting startup costs by [X]%."
        )
    ]

    outreach = OutreachDrafts(
        linkedin_connection_note=f"Hi [Name], I noticed your profile and background in tech. I'm a student learning {', '.join(flat_resume)[:40]} and looking to break into the industry. I would love to connect and learn about your career path!",
        recruiter_cold_message=f"Dear [Recruiter Name],\n\nI hope this email finds you well. My name is {name}, and I'm a student at [University] pursuing a degree in Computer Science. I recently came across your opening for [Role] and wanted to reach out. With my experience in {', '.join(flat_resume)[:50]}, I am excited about the opportunity. I have attached my resume and would welcome a brief conversation.\n\nBest regards,\n{name}",
        internship_application_email=f"Subject: Application for Software Engineering Internship - {name}\n\nDear Hiring Team,\n\nI am writing to express my interest in your internship program. As a student passionate about software engineering, I have built projects utilizing React, FastAPI, and Python. Based on the requirements, my skillset in software design matches your target job description. Thank you for your time.\n\nSincerely,\n{name}\n{email}"
    )

    return {
        "summary": "This is a detailed analysis generated in preview mode. Your resume shows a strong core in programming, but could benefit from explicitly mentioning DevOps or Cloud deployment methodologies. Adding quantifiable metrics to your project experience will increase recruitment visibility.",
        "resume_score": 72,
        "section_feedback": {
            "experience": "Ensure each employment bullet point highlights a direct commercial or system impact.",
            "projects": "Highlight active deployment links, containerization setup, and GitHub repositories.",
            "skills": "Group skills logically into backend, frontend, tools, and languages to make the resume easy to scan."
        },
        "weak_lines": weak_lines,
        "rewritten_lines": rewritten_details,
        "missing_skills": missing_list,
        "project_recommendations": project_recs,
        "coursework_translation": coursework,
        "outreach_drafts": outreach,
        "cover_letter": f"Dear Hiring Manager,\n\nI am writing to express my enthusiasm for the position. As a student developer with hands-on project experience, I have successfully designed, built, and optimized full-stack applications. In my previous work, I implemented solutions using React, FastAPI, and databases.\n\nYour job description emphasizes knowledge of {', '.join(missing_list[:3])}. I have proactively developed academic projects addressing these exact skills. I am eager to bring my problem-solving ability to your team.\n\nThank you for your consideration.\n\nSincerely,\n{name}",
        "next_steps": [
            f"Add {', '.join(missing_list[:3])} to your skills matrix after building a quick sample project.",
            "Replace weak bullet points with the active action verbs suggestions.",
            "Draft your outreach messages to recruiters active in this company."
        ]
    }

def analyze_resume_with_ai(resume_text: str, job_description: str) -> Dict[str, Any]:
    """
    Sends the resume text and targeted job description to Gemini to obtain
    detailed structural feedback in JSON format.
    Fails over to a local helper if API keys are missing.
    """
    if not settings.GEMINI_API_KEY:
        logger.info("GEMINI_API_KEY not configured. Falling back to structured mock feedback.")
        return generate_mock_feedback(resume_text, job_description)
        
    prompt_content = (
        f"Please analyze the following resume details against the targeted job description.\n\n"
        f"--- START RESUME ---\n{resume_text}\n--- END RESUME ---\n\n"
        f"--- START JOB DESCRIPTION ---\n{job_description}\n--- END JOB DESCRIPTION ---\n"
    )
    
    # Call Gemini model
    model = genai.GenerativeModel(
        model_name="gemini-1.5-flash",
        system_instruction=SYSTEM_PROMPT
    )
    
    # Retry once if validation or parsing fails
    for attempt in range(2):
        try:
            response = model.generate_content(
                prompt_content,
                generation_config=genai.types.GenerationConfig(
                    response_mime_type="application/json",
                    response_schema=AIFeedbackResponse,
                    temperature=0.2
                )
            )
            result_dict = json.loads(response.text)
            
            # Strict validation using Pydantic schema
            validated = AIFeedbackResponse(**result_dict)
            return validated.model_dump()
            
        except Exception as e:
            if attempt == 1:
                logger.error(f"Error calling Gemini API on final attempt: {str(e)}. Falling back to mock.")
                return generate_mock_feedback(resume_text, job_description)
            logger.warning(f"Gemini API attempt {attempt + 1} failed, retrying... Error: {str(e)}")

