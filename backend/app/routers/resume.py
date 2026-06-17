from fastapi import APIRouter, UploadFile, File, HTTPException, status, Depends
from app.core.config import settings
from app.core.limiter import check_rate_limit
from app.schemas.resume import ParsedResumeResponse
from app.services.parser import (
    extract_pdf_text,
    extract_docx_text,
    clean_resume_text,
    detect_resume_sections,
    tag_skills_from_text
)

router = APIRouter(prefix="/api/resume", tags=["Resume"], dependencies=[Depends(check_rate_limit)])

@router.post("/upload", response_model=ParsedResumeResponse)
async def upload_resume(file: UploadFile = File(...)):
    filename = file.filename or ""
    file_ext = filename.split('.')[-1].lower() if '.' in filename else ""
    
    # 1. Validate file extension
    if file_ext not in settings.allowed_types_list:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={
                "error": True,
                "code": "INVALID_FILE_TYPE",
                "message": f"Invalid file type. Only {settings.ALLOWED_FILE_TYPES.upper()} are allowed."
            }
        )
        
    # 2. Read contents and validate size
    contents = await file.read()
    max_size_bytes = settings.MAX_FILE_SIZE_MB * 1024 * 1024
    if len(contents) > max_size_bytes:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={
                "error": True,
                "code": "FILE_TOO_LARGE",
                "message": f"File size exceeds the limit of {settings.MAX_FILE_SIZE_MB}MB."
            }
        )
        
    # 3. Extract text based on file type
    try:
        if file_ext == "pdf":
            raw_text = extract_pdf_text(contents)
        elif file_ext == "docx":
            raw_text = extract_docx_text(contents)
        else:
            raise ValueError("Unsupported extension")
    except ValueError as e:
        error_msg = str(e)
        if error_msg == "UNREADABLE_DOCUMENT_FORMAT":
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                detail={
                    "error": True,
                    "code": "UNREADABLE_DOCUMENT_FORMAT",
                    "message": "The uploaded file is encrypted, password-protected, or unreadable."
                }
            )
        else:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail={
                    "error": True,
                    "code": "INVALID_FILE_CONTENT",
                    "message": "Failed to extract text from the file."
                }
            )
            
    # 4. Clean text
    clean_text = clean_resume_text(raw_text)
    if not clean_text:
         raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail={
                "error": True,
                "code": "EMPTY_FILE",
                "message": "The uploaded document contains no readable text."
            }
        )
        
    # 5. Detect sections
    sections = detect_resume_sections(clean_text)
    
    # 6. Tag skills
    detected_skills = tag_skills_from_text(clean_text)
    
    # 7. Format output
    return ParsedResumeResponse(
        raw_text=clean_text,
        education=sections["education"],
        experience=sections["experience"],
        projects=sections["projects"],
        skills=sections["skills"],
        certifications=sections["certifications"],
        miscellaneous=sections["miscellaneous"],
        detected_skills=detected_skills
    )
