from pydantic import BaseModel
from typing import List, Dict

class ParsedResumeResponse(BaseModel):
    raw_text: str
    education: List[str]
    experience: List[str]
    projects: List[str]
    skills: List[str]
    certifications: List[str]
    miscellaneous: List[str]
    detected_skills: Dict[str, List[str]]
