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
    prompt = f"""
    Evaluate the following LinkedIn profile section: {section_name}.
    Give a score from 0 to 10 and suggest improvements with 70 words.
    Content: {content}
    """
    
    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",  
        messages=[
            {"role": "system", "content": "You are a LinkedIn profile optimization expert."},
            {"role": "user", "content": prompt}
        ]
    )
    
    return response.choices[0].message.content

def extract_hashtags(about: str) -> List[str]:
    """
    Use LLM to generate exactly 4 relevant hashtags based on the About section.
    """
    prompt = f"""
    Based on the following LinkedIn profile About section, generate exactly 4 relevant hashtags.
    
    🔹 About Section: {about}
    
    Return the hashtags as a comma-separated list, ensuring there are exactly 4 hashtags.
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

def analyze_profile(profile_data: Dict[str, Any]) -> Dict[str, Any]:
    """
    Analyze each section of a LinkedIn profile and compute scores.
    """
    sections = ["about", "headline", "job_title", "follower_count", "experience", "certificates", "skills", "posts"]
    scores = {}

    about = profile_data.get("data", {}).get("about", "")

    for section in sections:
        content = profile_data.get("data", {}).get(section, "")
        
        if section == "experience" and isinstance(content, list):
            content = "\n\n".join([
                f"**{exp.get('title', 'Unknown')}** at {exp.get('company', 'Unknown')}\n"
                f"📅 **Duration:** {exp.get('date_range', 'N/A')} ({exp.get('duration', 'Unknown')})\n"
                f"📍 **Location:** {exp.get('location', 'Unknown')}\n"
                f"📜 **Job Type:** {exp.get('job_type', 'Unknown')}\n"
                f"💡 **Skills:** {exp.get('skills', 'None Provided')}\n"
                f"📝 **Description:** {exp.get('description', 'No Description Available')}"
                for exp in content
            ])
        elif section == "posts" and isinstance(content, list):
            content = "\n\n".join([
                f"📝 **Post Content:** {post.get('text', 'No Text Available')}\n"
                f"🔗 [Post URL]({post.get('post_url', '#')})\n"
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

    if about:
        hashtags = extract_hashtags(about)
        scores["top_4_hashtags"] = hashtags
    
    scores["recent_activity_time"] = profile_data.get("data", {}).get("recent_activity_time", "No recent activity")
    scores["latest_post_date"] = profile_data.get("data", {}).get("latest_post_date", "No posts available")
    
    try:
        numerical_scores = []
        for section, evaluation in scores.items():
            if section not in ["recent_activity_time", "latest_post_date", "top_4_hashtags"]:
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
