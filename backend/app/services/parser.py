import re
import io
from typing import Dict, List

import pdfplumber
import docx


# Skill dictionary categorized by tech domain
SKILL_DICTIONARY = {
    "programming_languages": [
        "python", "java", "javascript", "typescript", "c\\+\\+", "c#", "golang", "go",
        "rust", "ruby", "php", "swift", "kotlin", "html", "css", "sql", "shell", "bash"
    ],
    "frontend": [
        "react", "vue", "angular", "svelte", "next\\.js", "nextjs", "nuxt", "tailwind",
        "bootstrap", "sass", "webpack", "vite", "jquery", "redux", "graphql"
    ],
    "backend": [
        "fastapi", "express", "django", "flask", "spring boot", "spring", "nestjs",
        "node\\.js", "node", "laravel", "rails", "grpc"
    ],
    "databases": [
        "postgresql", "postgres", "mysql", "mongodb", "redis", "sqlite", "mariadb",
        "cassandra", "dynamodb", "oracle", "sql server"
    ],
    "cloud": [
        "aws", "amazon web services", "azure", "gcp", "google cloud", "heroku",
        "vercel", "netlify", "digitalocean"
    ],
    "devops": [
        "docker", "kubernetes", "git", "github", "gitlab", "jenkins", "github actions",
        "ansible", "terraform", "nginx", "apache", "ci/cd", "cicd"
    ],
    "ai_ml": [
        "pytorch", "tensorflow", "keras", "scikit-learn", "sklearn", "numpy", "pandas",
        "opencv", "nlp", "bert", "llm", "langchain", "huggingface", "mlops",
        "machine learning", "deep learning"
    ],
    "tools": [
        "postman", "jira", "confluence", "figma", "vscode", "vs code", "pycharm",
        "slack", "trello"
    ],
    "soft_skills": [
        "leadership", "communication", "teamwork", "problem solving", "agile", "scrum",
        "project management", "presentation", "critical thinking", "collaboration"
    ]
}


def extract_pdf_text(file_bytes: bytes) -> str:
    """
    Extract text from a PDF resume.

    Why this is needed:
    - Uploaded PDF comes as bytes.
    - ATS scoring cannot work on raw PDF bytes.
    - So we convert PDF pages into readable text.

    If extraction fails, we raise UNREADABLE_DOCUMENT_FORMAT.
    """
    try:
        text_pages: List[str] = []

        pdf_stream = io.BytesIO(file_bytes)

        with pdfplumber.open(pdf_stream) as pdf:
            # Some pdfplumber versions may not have is_encrypted.
            # So we use getattr safely.
            if getattr(pdf, "is_encrypted", False):
                raise ValueError("Password protected PDF")

            for page_number, page in enumerate(pdf.pages, start=1):
                page_text = page.extract_text()

                if page_text and page_text.strip():
                    text_pages.append(page_text.strip())
                else:
                    print(f"PDF DEBUG: No readable text found on page {page_number}")

        extracted_text = "\n".join(text_pages).strip()

        if not extracted_text:
            raise ValueError("No readable text found in PDF")

        return extracted_text

    except Exception as e:
        # This print helps us debug the real backend reason.
        # It will show in the backend terminal.
        print("PDF PARSING ERROR:", repr(e))
        raise ValueError("UNREADABLE_DOCUMENT_FORMAT") from e


def extract_docx_text(file_bytes: bytes) -> str:
    """
    Extract text from a DOCX resume.

    It reads:
    - normal paragraphs
    - table content
    """
    try:
        doc_stream = io.BytesIO(file_bytes)
        document = docx.Document(doc_stream)

        text_elements: List[str] = []

        # Extract paragraph text
        for paragraph in document.paragraphs:
            text = paragraph.text.strip()
            if text:
                text_elements.append(text)

        # Extract table text
        for table in document.tables:
            for row in table.rows:
                row_text = []
                for cell in row.cells:
                    cell_text = cell.text.strip()
                    if cell_text:
                        row_text.append(cell_text)

                if row_text:
                    text_elements.append(" | ".join(row_text))

        extracted_text = "\n".join(text_elements).strip()

        if not extracted_text:
            raise ValueError("No readable text found in DOCX")

        return extracted_text

    except Exception as e:
        print("DOCX PARSING ERROR:", repr(e))
        raise ValueError("UNREADABLE_DOCUMENT_FORMAT") from e


def clean_resume_text(raw_text: str) -> str:
    """
    Clean raw extracted resume text.

    This makes the text easier for:
    - section detection
    - skill detection
    - ATS scoring
    """
    if not raw_text:
        return ""

    cleaned = raw_text

    # Normalize common bullet symbols
    bullet_symbols = [
        "•", "▪", "◦", "▫", "✓", "✔", "★",
        "â€¢", "â–ª", "â—¦", "â–«", "âœ“", "âœ”", "â˜…"
    ]

    for bullet in bullet_symbols:
        cleaned = cleaned.replace(bullet, "- ")

    # Normalize tabs and repeated spaces
    cleaned = re.sub(r"[ \t]+", " ", cleaned)

    # Normalize multiple blank lines
    cleaned = re.sub(r"\n\s*\n+", "\n\n", cleaned)

    # Remove spaces before new lines
    cleaned = re.sub(r" +\n", "\n", cleaned)

    return cleaned.strip()


def detect_resume_sections(clean_text: str) -> Dict[str, List[str]]:
    """
    Split resume text into standard resume sections.

    Sections:
    - education
    - experience
    - projects
    - skills
    - certifications
    - miscellaneous
    """
    sections = {
        "education": [],
        "experience": [],
        "projects": [],
        "skills": [],
        "certifications": [],
        "miscellaneous": []
    }

    header_patterns = {
        "education": re.compile(
            r"^(education|academic|studies|qualifications|academic history|educational background)$",
            re.IGNORECASE
        ),
        "experience": re.compile(
            r"^(experience|employment|work history|professional experience|career history|internship|work experience)$",
            re.IGNORECASE
        ),
        "projects": re.compile(
            r"^(projects|academic projects|personal projects|selected projects|technical projects|key projects)$",
            re.IGNORECASE
        ),
        "skills": re.compile(
            r"^(skills|technical skills|core competencies|technologies|proficiencies|skills & tools|skills and tools)$",
            re.IGNORECASE
        ),
        "certifications": re.compile(
            r"^(certifications|licenses|credentials|courses|awards|achievements)$",
            re.IGNORECASE
        )
    }

    lines = clean_text.split("\n")
    current_section = "miscellaneous"

    for line in lines:
        trimmed_line = line.strip()

        if not trimmed_line:
            continue

        is_header = False

        # Resume headers are usually short
        if len(trimmed_line) < 50:
            clean_heading = re.sub(r"^[\d\-\.\s\*#]+", "", trimmed_line).strip()

            for section_name, pattern in header_patterns.items():
                if pattern.match(clean_heading):
                    current_section = section_name
                    is_header = True
                    break

        if is_header:
            continue

        sections[current_section].append(trimmed_line)

    return sections


def tag_skills_from_text(text: str) -> Dict[str, List[str]]:
    """
    Detect skills from resume/job description text.

    This is dictionary-based skill detection.
    It checks whether known skills appear in the text.
    """
    detected_skills: Dict[str, List[str]] = {}

    if not text:
        return detected_skills

    lower_text = text.lower()

    for category, skills in SKILL_DICTIONARY.items():
        detected_in_category = set()

        for skill_pattern in skills:
            try:
                # Special handling for symbols like C++, C#, Node.js, Next.js
                if any(symbol in skill_pattern for symbol in ["\\+", "#", "\\.", "/", "-"]):
                    pattern = re.compile(rf"(?<!\w){skill_pattern}(?!\w)", re.IGNORECASE)
                else:
                    pattern = re.compile(rf"\b{skill_pattern}\b", re.IGNORECASE)

                if pattern.search(lower_text):
                    clean_skill_name = skill_pattern.replace("\\", "")

                    nice_name = " ".join(
                        word.capitalize() for word in clean_skill_name.split()
                    )

                    special_names = {
                        "next.js": "Next.js",
                        "nextjs": "Next.js",
                        "nestjs": "NestJS",
                        "node.js": "Node.js",
                        "c++": "C++",
                        "c#": "C#",
                        "gcp": "GCP",
                        "aws": "AWS",
                        "ci/cd": "CI/CD",
                        "cicd": "CI/CD",
                        "sql": "SQL",
                        "html": "HTML",
                        "css": "CSS",
                        "llm": "LLM",
                        "nlp": "NLP",
                        "api": "API",
                        "vscode": "VS Code",
                        "vs code": "VS Code"
                    }

                    nice_name = special_names.get(nice_name.lower(), nice_name)
                    detected_in_category.add(nice_name)

            except re.error as e:
                print(f"SKILL REGEX ERROR for {skill_pattern}:", repr(e))

        if detected_in_category:
            detected_skills[category] = sorted(list(detected_in_category))

    return detected_skills