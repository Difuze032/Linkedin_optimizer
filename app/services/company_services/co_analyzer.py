import json
import os
from typing import Dict, List, Any
from groq import Groq

# Initialize Groq client
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
if not GROQ_API_KEY:
    raise ValueError("GROQ_API_KEY environment variable is not set")

client = Groq(api_key=GROQ_API_KEY)



def evaluate_section(section_name: str, content: str) -> str:
    """
    Send the section data to the LLM model for evaluation.
    Returns a score and improvement suggestions.
    """
    # prompt = f"""
    # Evaluate the following company LinkedIn section: {section_name}.
    # Give a score from 0 to 10 and suggest improvements with 70 words.
    # Content: {content}
    # """
    prompt = f"""
    Analyze the following LinkedIn company {section_name} section as a business profile optimization specialist:

    CONTENT TO REVIEW: {content}

    Provide a detailed evaluation with:

    1. RATING: Score from 0-10 (with one decimal precision) based on clarity, engagement potential, SEO optimization, brand alignment, and competitor differentiation

    2. STRENGTHS (30 words): Identify 1-2 effective elements that successfully communicate company value

    3. OPTIMIZATION OPPORTUNITIES (100 words): Provide 3 specific, actionable improvements with:
    - What exactly needs changing
    - Why this change matters for business outcomes
    - A concrete example of the improved version

    4. INDUSTRY BENCHMARK: Brief comparison to industry leaders' approach to this section

    5. KEYWORDS: Suggest 3-5 strategic keywords that should be incorporated for improved searchability

    Format response with clear sections and bullet points. Total response length: 200-250 words.
    """
    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",  
        messages=[
            {"role": "system", "content": "You are a LinkedIn company profile optimization expert."},
            {"role": "user", "content": prompt}
        ]
    )
    
    return response.choices[0].message.content

def extract_hashtags(description: str) -> List[str]:
    """
    Use LLM to generate exactly 4 relevant hashtags based on the company description.
    """
    # prompt = f"""
    # Based on the following company description, generate exactly 4 relevant hashtags.
    
    # 🔹 Description: {description}
    
    # Return the hashtags as a comma-separated list, ensuring there are exactly 4 hashtags.
    # """
    prompt = f"""
Analyze the following company description and generate exactly 4 high-impact hashtags that will maximize content discovery and brand positioning:

COMPANY DESCRIPTION: {description}

When creating hashtags:
1. Include a mix of specificity levels: one industry-wide hashtag, one niche-specific hashtag, one trending/topical hashtag, and one branded or unique hashtag
2. Consider search volume and competition level for each hashtag
3. Ensure hashtags are neither too generic (e.g., #business) nor too specific (e.g., #smallbusinessinseattlespecializinginorganiccoffee)
4. Limit each hashtag to 1-3 words maximum without spaces
5. Avoid hashtags with potential negative associations or double meanings

Return only the 4 hashtags in a comma-separated format without explanation or commentary. Format each hashtag with the # symbol.
"""
    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {"role": "system", "content": "You are a LinkedIn branding expert, skilled in generating relevant hashtags."},
            {"role": "user", "content": prompt}
        ]
    )
    
    hashtags_text = response.choices[0].message.content
    hashtags = [hashtag.strip() for hashtag in hashtags_text.split(",")]
    
    return hashtags

def analyze_company_profile(company_data: Dict[str, Any]) -> Dict[str, Any]:
    """
    Analyze each section of a company LinkedIn profile and compute scores.
    """
    sections = ["company_name", "employee_count", "employee_range", "follower_count", "funding_info", "city", "industries", "specialties", "posts"]
    scores = {}

    description = company_data.get("data", {}).get("description", "")

    for section in sections:
        content = company_data.get("data", {}).get(section, "")
        
        if section == "funding_info" and isinstance(content, dict):
            content = " | ".join([f"{key}: {value}" for key, value in content.items() if value])
        elif section == "industries" and isinstance(content, list):
            content = ", ".join(content)
        elif section == "posts" and isinstance(content, list):
            content = "\n\n".join([
                f"📝 **Post Content:** {post.get('text', 'No Text Available')}\n"
                f"🔗 [Post URL]({post.get('url', '#')})\n"
                f"👍 **Likes:** {post.get('num_likes', 0)}  💬 **Comments:** {post.get('num_comments', 0)}  🔄 **Reposts:** {post.get('num_reposts', 0)}\n"
                f"🕒 **Posted On:** {post.get('posted', 'Unknown Date')}"
                for post in content
            ])
        elif isinstance(content, list):
            content = "\n".join([str(item) for item in content])
        
        if content:
            scores[section] = evaluate_section(section, content)
        else:
            scores[section] = "No data provided"

    if description:
        hashtags = extract_hashtags(description)
        scores["top_4_hashtags"] = hashtags
    
    scores["latest_post_date"] = company_data.get("data", {}).get("latest_post_date", "No posts available")
    
    try:
        numerical_scores = []
        for section, evaluation in scores.items():
            if section not in ["latest_post_date", "top_4_hashtags"]:
                try:
                    score_text = evaluation.split('\n')[0]
                    score = int(score_text.split('/')[0].strip().split()[-1])
                    numerical_scores.append(score)
                except (IndexError, ValueError):
                    continue
        
        if numerical_scores:
            overall_score = sum(numerical_scores) / len(numerical_scores)
            scores["overall_score"] = f"{overall_score:.1f}/10"
        else:
            scores["overall_score"] = "Unable to calculate"
    except Exception:
        scores["overall_score"] = "Unable to calculate"
    
    return scores
