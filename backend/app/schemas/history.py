from pydantic import BaseModel
from datetime import datetime

class HistoryItemCreate(BaseModel):
    resume_filename: str
    job_title: str
    overall_score: float
    skills_alignment_score: float
    action_verb_score: float
    quantifiable_impact_score: float
    formatting_structure_score: float

class HistoryItemResponse(HistoryItemCreate):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True
