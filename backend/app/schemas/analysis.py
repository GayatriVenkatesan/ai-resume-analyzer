from pydantic import BaseModel
from typing import List, Dict, Any
from app.schemas.ai_feedback_schema import RewrittenLineDetail, ProjectRecommendation, CourseworkTranslation, OutreachDrafts

class AnalysisRequest(BaseModel):
    resume_text: str
    parsed_resume: Dict[str, Any]
    detected_skills: Dict[str, List[str]]
    job_description: str

class WeakPhraseDetail(BaseModel):
    line: str
    weak_phrase: str
    suggestion: str

class ATSScoreResponse(BaseModel):
    # Algorithmic Scores
    overall_score: float
    skills_alignment_score: float
    action_verb_score: float
    quantifiable_impact_score: float
    formatting_structure_score: float
    matched_skills: List[str]
    missing_skills: List[str]
    weak_phrases: List[WeakPhraseDetail]
    missing_metrics_lines: List[str]
    
    # AI Feedback Engine Data
    improvement_summary: str
    section_feedback: Dict[str, str]
    rewritten_lines: List[RewrittenLineDetail]
    project_recommendations: List[ProjectRecommendation]
    coursework_translation: List[CourseworkTranslation]
    outreach_drafts: OutreachDrafts
    cover_letter: str
    next_steps: List[str]
