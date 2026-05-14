from typing import Dict, List, Any

def extract_details(data: List[Dict[str, Any]]) -> Dict[str, Any]:
    """
    Extract relevant details from the LinkedIn API responses and structure them.
    
    Args:
        data: List of responses from different LinkedIn API endpoints
    
    Returns:
        Structured profile data dictionary
    """
    # Extract basic profile data
    profile = data[0]["data"] if len(data) > 0 and "data" in data[0] else {}
    
    # Extract posts data if available
    posts = data[3]["data"] if len(data) > 3 and "data" in data[3] else []
    
    # Extract activity timestamps
    recent_activity_time = ""
    if len(data) > 1 and "data" in data[1]:
        recent_activity_time = data[1]["data"].get("recent_activity_time", "")
    
    latest_post_date = ""
    if len(data) > 2 and "data" in data[2]:
        latest_post_date = data[2]["data"].get("latest_datetime", "")
    
    # Build the structured profile data
    extracted_data = {
        "full_name": profile.get("full_name", ""),
        "about": profile.get("about", ""),
        "headline": profile.get("headline", ""),
        "job_title": profile.get("headline", "").split(" at ")[0] if " at " in profile.get("headline", "") else "",
        "profile_image_url": profile.get("profile_image_url", ""),
        "follower_count": profile.get("follower_count", 0),
        "experience": profile.get("experiences", []),
        "certificates": profile.get("certifications", []),
        "skills": profile.get("skills", []),
        "education": profile.get("educations", []),
        "publications": profile.get("publications", []),
        "recent_activity_time": recent_activity_time,
        "latest_post_date": latest_post_date,
        "posts": []
    }
    
    # Process posts data
    for post in posts:
        extracted_data["posts"].append({
            "posted": post.get("posted", ""),
            "text": post.get("text", ""),
            "num_comments": post.get("num_comments", 0),
            "num_likes": post.get("num_likes", 0),
            "num_reposts": post.get("num_reposts", 0),
            "num_interests": post.get("num_interests", 0),
            "post_url": post.get("post_url", "")
        })
    
    return extracted_data

