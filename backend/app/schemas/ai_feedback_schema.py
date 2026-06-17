from pydantic import BaseModel
from typing import List, Dict

class RewrittenLineDetail(BaseModel):
    old_line: str
    new_line: str
    reason: str

class ProjectRecommendation(BaseModel):
    title: str
    target_missing_skill: str
    problem_statement: str
    tech_stack: str
    core_features: List[str]
    implementation_steps: List[str]
    resume_bullet_after_completion: str

class CourseworkTranslation(BaseModel):
    course_name: str
    market_tags: str

class OutreachDrafts(BaseModel):
    linkedin_connection_note: str
    recruiter_cold_message: str
    internship_application_email: str

class AIFeedbackResponse(BaseModel):
    summary: str
    resume_score: int
    section_feedback: Dict[str, str]
    weak_lines: List[str]
    rewritten_lines: List[RewrittenLineDetail]
    missing_skills: List[str]
    project_recommendations: List[ProjectRecommendation]
    coursework_translation: List[CourseworkTranslation]
    outreach_drafts: OutreachDrafts
    cover_letter: str
    next_steps: List[str]
