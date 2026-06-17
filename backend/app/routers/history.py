from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.db.database import get_db, AnalysisHistory
from app.schemas.history import HistoryItemCreate, HistoryItemResponse

router = APIRouter(prefix="/api/analysis", tags=["History"])

@router.post("/save", response_model=HistoryItemResponse)
def save_analysis(item: HistoryItemCreate, db: Session = Depends(get_db)):
    try:
        db_item = AnalysisHistory(
            resume_filename=item.resume_filename,
            job_title=item.job_title,
            overall_score=item.overall_score,
            skills_alignment_score=item.skills_alignment_score,
            action_verb_score=item.action_verb_score,
            quantifiable_impact_score=item.quantifiable_impact_score,
            formatting_structure_score=item.formatting_structure_score
        )
        db.add(db_item)
        db.commit()
        db.refresh(db_item)
        return db_item
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to save history: {str(e)}"
        )

@router.get("/history", response_model=List[HistoryItemResponse])
def get_analysis_history(db: Session = Depends(get_db)):
    try:
        items = db.query(AnalysisHistory).order_by(AnalysisHistory.created_at.desc()).all()
        return items
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch history: {str(e)}"
        )
