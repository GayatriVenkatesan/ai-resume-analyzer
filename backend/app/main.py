from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from app.routers import resume, analysis, history
from app.db.database import init_db

app = FastAPI(
    title="AI Resume Analyzer API",
    description="Backend API for parsing, scoring, and analyzing resumes against job descriptions.",
    version="1.0.0"
)

@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    return JSONResponse(
        status_code=422,
        content={
            "error": True,
            "code": "VALIDATION_ERROR",
            "message": "The input data failed schema validation checks.",
            "details": exc.errors()
        }
    )

@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exc: HTTPException):
    if isinstance(exc.detail, dict):
        return JSONResponse(
            status_code=exc.status_code,
            content=exc.detail
        )
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "error": True,
            "code": "API_ERROR",
            "message": exc.detail
        }
    )

# CORS configurations to allow frontend access
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize database schemas on startup
@app.on_event("startup")
def startup_db_init():
    init_db()

# Register routers
app.include_router(resume.router)
app.include_router(analysis.router)
app.include_router(history.router)

@app.get("/health")
async def health_check():
    return {
        "status": "ok",
        "service": "AI Resume Analyzer API"
    }

