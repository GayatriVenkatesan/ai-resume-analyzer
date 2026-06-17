from app.services.parser import detect_resume_sections, tag_skills_from_text, clean_resume_text
from app.services.scoring import (
    calculate_skills_alignment,
    calculate_action_verb_score,
    calculate_quantifiable_impact_score,
    calculate_formatting_structure_score,
    calculate_overall_score
)

def test_clean_resume_text():
    raw = "• Worked on python\n\n\n▪ Helped with React"
    cleaned = clean_resume_text(raw)
    assert "- Worked on python" in cleaned
    assert "- Helped with React" in cleaned
    assert "\n\n\n" not in cleaned

def test_detect_resume_sections():
    text = "John Doe\n\nEDUCATION\nUniversity of Technology\n\nWORK EXPERIENCE\nDeveloper at Tech Corp - built python services"
    sections = detect_resume_sections(text)
    assert "University of Technology" in sections["education"]
    assert "Developer at Tech Corp - built python services" in sections["experience"]

def test_tag_skills_from_text():
    text = "Experienced in Python, React, Next.js, and Postgresql databases."
    skills = tag_skills_from_text(text)
    assert "Python" in skills["programming_languages"]
    assert "React" in skills["frontend"]
    assert "Next.js" in skills["frontend"]
    assert "PostgreSQL" in skills["databases"]

def test_calculate_skills_alignment():
    resume_skills = {"programming_languages": ["Python", "JavaScript"]}
    jd_skills = {"programming_languages": ["Python", "Go"]}
    score, matched, missing = calculate_skills_alignment(resume_skills, jd_skills)
    assert score == 50.0
    assert "Python" in matched
    assert "Go" in missing

def test_calculate_action_verb_score():
    bullets = [
        "Built a responsive React app", # strong
        "Responsible for writing SQL queries", # weak
        "Helped with CSS code" # weak
    ]
    score, weak_lines, details = calculate_action_verb_score(bullets)
    # 1 out of 3 is strong -> 33.3%
    assert score == 33.3
    assert len(weak_lines) == 2
    assert "responsible for" in details[0]["weak_phrase"]

def test_calculate_quantifiable_impact_score():
    bullets = [
        "Optimized queries by 45% using indexes", # has metric
        "Wrote python scripts", # no metric
        "Worked on 5 databases" # has metric
    ]
    score, missing = calculate_quantifiable_impact_score(bullets)
    # 2 out of 3 have metrics -> 66.7%
    assert score == 66.7
    assert len(missing) == 1
    assert "Wrote python scripts" in missing

def test_calculate_formatting_structure_score():
    parsed = {
        "education": ["Uni"],
        "skills": ["Python"],
        "projects": ["Webapp"],
        "experience": [] # missing
    }
    score = calculate_formatting_structure_score(parsed)
    # 3 out of 4 present -> 75.0
    assert score == 75.0

def test_calculate_overall_score():
    score = calculate_overall_score(80.0, 70.0, 60.0, 100.0)
    # (0.40 * 80) + (0.20 * 70) + (0.30 * 60) + (0.10 * 100)
    # = 32 + 14 + 18 + 10 = 74.0
    assert score == 74.0
