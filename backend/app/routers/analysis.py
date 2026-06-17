from fastapi import APIRouter, HTTPException, status, Depends
from app.core.limiter import check_rate_limit
from app.schemas.analysis import AnalysisRequest, ATSScoreResponse
from app.services.parser import tag_skills_from_text
from app.services.scoring import (
    split_into_bullets,
    calculate_skills_alignment,
    calculate_action_verb_score,
    calculate_quantifiable_impact_score,
    calculate_formatting_structure_score,
    calculate_overall_score
)
from app.services.ai_service import analyze_resume_with_ai

router = APIRouter(prefix="/api/analysis", tags=["Analysis"], dependencies=[Depends(check_rate_limit)])

@router.post("", response_model=ATSScoreResponse)
async def analyze_resume_endpoint(request: AnalysisRequest):
    # 1. Validate inputs
    if not request.job_description.strip():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={
                "error": True,
                "code": "MISSING_JOB_DESCRIPTION",
                "message": "Job description content cannot be empty."
            }
        )
        
    if not request.resume_text.strip():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={
                "error": True,
                "code": "MISSING_RESUME_TEXT",
                "message": "Parsed resume content cannot be empty."
            }
        )
        
    # 2. Extract job description keywords
    jd_skills = tag_skills_from_text(request.job_description)
    
    # 3. Calculate skills alignment
    alignment_score, matched_skills, missing_skills = calculate_skills_alignment(
        request.detected_skills, jd_skills
    )
    
    # 4. Split resume into bullet lines for sentence metrics
    bullets = split_into_bullets(request.parsed_resume)
    
    # 5. Calculate action verb metrics
    action_verb_score, weak_verb_lines, weak_phrases = calculate_action_verb_score(bullets)
    
    # 6. Calculate quantifiable impact metrics
    quantifiable_score, missing_metrics_lines = calculate_quantifiable_impact_score(bullets)
    
    # 7. Calculate formatting layout structure metrics
    formatting_score = calculate_formatting_structure_score(request.parsed_resume)
    
    # 8. Apply weights for overall ATS Match rating
    overall_score = calculate_overall_score(
        alignment_score, action_verb_score, quantifiable_score, formatting_score
    )
    
    # 9. Call generative AI feedback service for deep content assistance
    ai_feedback = analyze_resume_with_ai(request.resume_text, request.job_description)
    
    # Use AI-generated summary, but allow a fallback if not provided
    improvement_summary = ai_feedback.get("summary", "")
    if not improvement_summary:
        matched_count = len(matched_skills)
        missing_count = len(missing_skills)
        improvement_summary = (
            f"Your resume matches {matched_count} required skills, but is missing {missing_count} key technologies. "
            f"Please address the identified missing skills to elevate your matching potential."
        )
        
    # 10. Merge and return results
    return ATSScoreResponse(
        # Scores
        overall_score=overall_score,
        skills_alignment_score=alignment_score,
        action_verb_score=action_verb_score,
        quantifiable_impact_score=quantifiable_score,
        formatting_structure_score=formatting_score,
        matched_skills=matched_skills,
        missing_skills=missing_skills,
        weak_phrases=weak_phrases,
        missing_metrics_lines=missing_metrics_lines,
        
        # AI Data
        improvement_summary=improvement_summary,
        section_feedback=ai_feedback.get("section_feedback", {}),
        rewritten_lines=ai_feedback.get("rewritten_lines", []),
        project_recommendations=ai_feedback.get("project_recommendations", []),
        coursework_translation=ai_feedback.get("coursework_translation", []),
        outreach_drafts=ai_feedback.get("outreach_drafts", {
            "linkedin_connection_note": "",
            "recruiter_cold_message": "",
            "internship_application_email": ""
        }),
        cover_letter=ai_feedback.get("cover_letter", ""),
        next_steps=ai_feedback.get("next_steps", [])
    )
