import re
from typing import Dict, List, Any, Tuple

WEAK_PHRASES = [
    "responsible for", "helped with", "worked on", "involved in", 
    "participated in", "did", "made", "assisted", "handled"
]

STRONG_VERBS = {
    "built", "developed", "designed", "implemented", "optimized", "automated", 
    "led", "improved", "analyzed", "spearheaded", "architected", "created", 
    "engineered", "executed", "formulated", "coordinated", "designed", "directed", 
    "established", "initiated", "managed", "supervised", "pioneered", "restructured", 
    "revamped", "transformed", "increased", "maximized", "minimized", "resolved"
}

def split_into_bullets(parsed_sections: Dict[str, List[str]]) -> List[str]:
    """
    Gather bullet points from experience and projects sections, which typically contain impact statements.
    """
    bullets = []
    # Focus on Experience and Projects for bullet analysis
    target_sections = ["experience", "projects"]
    
    for section in target_sections:
        lines = parsed_sections.get(section, [])
        for line in lines:
            trimmed = line.strip()
            # If the line starts with standard bullet indicators
            if trimmed.startswith("-") or trimmed.startswith("*") or trimmed.startswith("•"):
                bullets.append(re.sub(r'^[\-\*•\s]+', '', trimmed).strip())
            # Or if it's a non-empty string in experience/projects, treat it as a bullet line
            elif trimmed and len(trimmed) > 15:
                bullets.append(trimmed)
                
    return bullets

def calculate_skills_alignment(resume_skills: Dict[str, List[str]], jd_skills: Dict[str, List[str]]) -> Tuple[float, List[str], List[str]]:
    """
    Compare resume skills with job description skills.
    Returns: (alignment_score, matched_skills, missing_skills)
    """
    # Flatten categories to get all skills
    flat_resume = set()
    for cat, skills in resume_skills.items():
        for s in skills:
            flat_resume.add(s.lower())
            
    flat_jd = set()
    for cat, skills in jd_skills.items():
        for s in skills:
            flat_jd.add(s.lower())
            
    if not flat_jd:
        return 100.0, [], []
        
    matched = flat_jd.intersection(flat_resume)
    missing = flat_jd.difference(flat_resume)
    
    # Capitalize for response
    matched_list = []
    for s in jd_skills:
        for val in jd_skills[s]:
            if val.lower() in matched:
                matched_list.append(val)
                
    missing_list = []
    for s in jd_skills:
        for val in jd_skills[s]:
            if val.lower() in missing:
                missing_list.append(val)
                
    score = (len(matched) / len(flat_jd)) * 100.0
    return round(score, 1), sorted(list(set(matched_list))), sorted(list(set(missing_list)))

def calculate_action_verb_score(bullets: List[str]) -> Tuple[float, List[str], List[Dict[str, Any]]]:
    """
    Checks for strong action verbs and flags weak phrases in bullet points.
    Returns: (action_verb_score, weak_verb_lines, weak_phrase_details)
    """
    if not bullets:
        return 100.0, [], []
        
    strong_count = 0
    weak_phrase_details = []
    weak_lines = []
    
    # We want to identify the first word of each bullet
    for bullet in bullets:
        words = re.findall(r'\b[a-zA-Z]+\b', bullet)
        first_word = words[0].lower() if words else ""
        
        # Check if first word is a strong verb
        is_strong = first_word in STRONG_VERBS
        if is_strong:
            strong_count += 1
            
        # Check for weak phrases anywhere in the bullet
        has_weak = False
        lower_bullet = bullet.lower()
        for phrase in WEAK_PHRASES:
            if phrase in lower_bullet:
                has_weak = True
                weak_phrase_details.append({
                    "line": bullet,
                    "weak_phrase": phrase,
                    "suggestion": f"Replace '{phrase}' with a strong action verb (e.g., Spearheaded, Architected, Optimized)."
                })
                break
                
        if has_weak or (not is_strong and len(bullet) > 0):
            weak_lines.append(bullet)
            
    # Score based on percentage of bullets starting with a strong action verb
    score = (strong_count / len(bullets)) * 100.0
    return round(score, 1), weak_lines, weak_phrase_details

def calculate_quantifiable_impact_score(bullets: List[str]) -> Tuple[float, List[str]]:
    """
    Evaluate if bullets contain numbers, metrics, or percentages, excluding dates/years.
    Returns: (quantifiable_impact_score, lines_missing_metrics)
    """
    if not bullets:
        return 100.0, []
        
    metric_count = 0
    missing_metrics_lines = []
    
    # Regex to match metrics: percentages, numbers (excluding years 1990-2029)
    # We match:
    # 1. Percentages: 45%, 12.5%
    # 2. Dollar/currency values: $5k, £200, 10M
    # 3. Numeric values that are not standard years (e.g. 500, 25, 1.5)
    # We ignore years: 1990-2029
    year_pattern = re.compile(r'\b(?:19|20)[0-2]\d\b')
    
    for bullet in bullets:
        # Temporarily strip out years from bullet text to avoid false positives on date ranges
        cleaned_bullet = year_pattern.sub('', bullet)
        
        # Look for numbers (integers or decimals) or percentages or dollar amounts
        has_metric = False
        if '%' in cleaned_bullet or '$' in cleaned_bullet:
            has_metric = True
        else:
            # Look for digits that aren't just single numbers inside words (e.g. CS101, GPT-4)
            numbers = re.findall(r'\b\d+(?:\.\d+)?\b', cleaned_bullet)
            if numbers:
                has_metric = True
                
        if has_metric:
            metric_count += 1
        else:
            missing_metrics_lines.append(bullet)
            
    score = (metric_count / len(bullets)) * 100.0
    return round(score, 1), missing_metrics_lines

def calculate_formatting_structure_score(parsed_sections: Dict[str, List[str]]) -> float:
    """
    Verifies presence of core resume sections: Education, Skills, Projects, Experience.
    Each present section contributes 25 points.
    """
    core_sections = ["education", "skills", "projects", "experience"]
    points = 0
    for sec in core_sections:
        if parsed_sections.get(sec) and len(parsed_sections[sec]) > 0:
            points += 25
            
    return float(points)

def calculate_overall_score(
    skills_alignment: float,
    action_verbs: float,
    quantifiable_impact: float,
    formatting_structure: float
) -> float:
    """
    Apply weighted formula:
    Overall Score = (0.40 * Skills_Alignment) + (0.20 * Action_Verbs) + (0.30 * Quantifiable_Impact) + (0.10 * Formatting_Structure)
    """
    overall = (0.40 * skills_alignment) + (0.20 * action_verbs) + (0.30 * quantifiable_impact) + (0.10 * formatting_structure)
    return round(overall, 1)
