# # app/services/linkedin_api.py
# import os
# import requests
# import json
# from typing import Dict, List, Any

# async def fetch_linkedin_profile(linkedin_url: str) -> Dict[str, Any]:
#     """
#     Fetch LinkedIn profile data using the RapidAPI LinkedIn Profile Data API
#     """
#     headers = {
#         "x-rapidapi-key": os.getenv("RAPIDAPI_KEY", "e6d4dca960mshf1c488baa14767ep184669jsnb3cf7c086c16"),
#         "x-rapidapi-host": "fresh-linkedin-profile-data.p.rapidapi.com"
#     }
    
#     querystring = {"linkedin_url": linkedin_url}
#     profile_details = []
    
#     # Define the endpoints to fetch data from
#     endpoints = [
#         "get-linkedin-profile", 
#         "get-profile-recent-activity-time", 
#         "profile-latest-post-date", 
#         "get-profile-posts",
#         "get-extra-profile-data",
#     ]
    
#     # Fetch data from each endpoint
#     for endpoint in endpoints:
#         url = f"https://fresh-linkedin-profile-data.p.rapidapi.com/{endpoint}"
#         response = requests.get(url, headers=headers, params=querystring)
#         if response.status_code != 200:
#             raise Exception(f"API request failed with status code {response.status_code}: {response.text}")
#         profile_details.append(response.json())
    
#     # Extract and structure the profile data
#     extracted_profile = extract_details(profile_details)
#     return extracted_profile

# def extract_details(data: List[Dict[str, Any]]) -> Dict[str, Any]:
#     """
#     Extract relevant details from the LinkedIn API response
#     """
#     profile = data[0]["data"]
#     posts = data[3]["data"] if len(data) > 3 and "data" in data[3] else []
#     recent_activity_time = data[1]["data"].get("recent_activity_time", "") if len(data) > 1 and "data" in data[1] else ""
#     latest_post_date = data[2]["data"].get("latest_datetime", "") if len(data) > 2 and "data" in data[2] else ""
#     extra_profile_data = data[4]["data"]


#     # Create structured profile data
#     extracted_data = {
#         "full_name": profile.get("full_name", ""),
#         "about": profile.get("about", ""),
#         "headline": profile.get("headline", ""),
#         "job_title": profile.get("headline", "").split(" at ")[0] if " at " in profile.get("headline", "") else "",
#         "profile_image_url": profile.get("profile_image_url", ""),
#         "follower_count": profile.get("follower_count", 0),
#         "experience": profile.get("experiences", []),
#         "certificates": profile.get("certifications", []),
#         "skills": profile.get("skills", []),
#         "education": profile.get("educations", []),
#         "publications": profile.get("publications", []),
#         "recent_activity_time": recent_activity_time,
#         "latest_post_date": latest_post_date,
#         "posts": []
#     }
    

#     extracted_data.update({
#         "skills": extra_profile_data.get("skills", []),
#         "certifications": extra_profile_data.get("certifications", []),
#         "awards": extra_profile_data.get("awards", []),
#         "languages": extra_profile_data.get("languages", [])
#     })

#     # Process posts data
#     for post in posts:
#         extracted_data["posts"].append({
#             "posted": post.get("posted", ""),
#             "text": post.get("text", ""),
#             "num_comments": post.get("num_comments", 0),
#             "num_likes": post.get("num_likes", 0),
#             "num_reposts": post.get("num_reposts", 0),
#             "num_interests": post.get("num_interests", 0),
#             "post_url": post.get("post_url", "")
#         })
    
#     return extracted_data



import os
import requests
import logging
from typing import Dict, List, Any

# Configure logging
logging.basicConfig(level=logging.DEBUG)

async def fetch_linkedin_profile(linkedin_url: str) -> Dict[str, Any]:
    """
    Fetch LinkedIn profile data using the RapidAPI LinkedIn Profile Data API
    """
    headers = {
        "x-rapidapi-key": "8dd7dd4d5bmshe5e697bb38e9005p103c2ejsn0ab77634d89e",
        "x-rapidapi-host": "fresh-linkedin-profile-data.p.rapidapi.com"
    }
    
    querystring = {"linkedin_url": linkedin_url}
    profile_details = []
    
    # Define the endpoints to fetch data from
    endpoints = [
        "get-linkedin-profile", 
        "get-profile-recent-activity-time", 
        "profile-latest-post-date", 
        "get-profile-posts",
        "get-extra-profile-data",
    ]
    print("wjkdbfvkwdfbvkwjdfbvkwfv erth")
    
    # Fetch data from each endpoint
    for endpoint in endpoints:
        url = f"https://fresh-linkedin-profile-data.p.rapidapi.com/{endpoint}"
        response = requests.get(url, headers=headers, params=querystring)
        logging.debug(f"Response from {endpoint}: {response.status_code}, {response.text}")
        
        if response.status_code != 200:
            error_message = f"API request failed for endpoint '{endpoint}' with status code {response.status_code}: {response.text}"
            logging.error(error_message)
            raise Exception(error_message)
        
        profile_details.append(response.json())
    
    # Extract and structure the profile data
    extracted_profile = extract_details(profile_details)
    print("wjkdbfvkwdfbvkwjdfbvkwfv")
    return extracted_profile

def extract_details(data: List[Dict[str, Any]]) -> Dict[str, Any]:
    """
    Extract relevant details from the LinkedIn API response
    """
    # Initialize default values for extracted data
    extracted_data = {
        "full_name": "",
        "about": "",
        "headline": "",
        "job_title": "",
        "profile_image_url": "",
        "follower_count": 0,
        "experience": [],
        "certificates": [],
        "skills": [],
        "education": [],
        "publications": [],
        "recent_activity_time": "",
        "latest_post_date": "",
        "posts": [],
        "awards": [],
        "languages": []
    }

    # Extract profile data (from get-linkedin-profile)
    if len(data) > 0 and "data" in data[0]:
        profile = data[0]["data"]
        extracted_data.update({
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
            "publications": profile.get("publications", [])
        })

    # Extract recent activity time (from get-profile-recent-activity-time)
    if len(data) > 1 and "data" in data[1]:
        extracted_data["recent_activity_time"] = data[1]["data"].get("recent_activity_time", "")

    # Extract latest post date (from profile-latest-post-date)
    if len(data) > 2 and "data" in data[2]:
        extracted_data["latest_post_date"] = data[2]["data"].get("latest_datetime", "")

    # Extract posts data (from get-profile-posts)
    if len(data) > 3 and "data" in data[3]:
        posts = data[3]["data"]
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

    # Extract extra profile data (from get-extra-profile-data)
    if len(data) > 4 and "data" in data[4]:
        extra_profile_data = data[4]["data"]
        extracted_data.update({
            "skills": extra_profile_data.get("skills", []),
            "certificates": extra_profile_data.get("certifications", []),
            "awards": extra_profile_data.get("awards", []),
            "languages": extra_profile_data.get("languages", [])
        })

    return extracted_data