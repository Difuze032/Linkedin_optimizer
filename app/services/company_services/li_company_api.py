import os
import requests
import logging
from typing import Dict, List, Any

# Configure logging
logging.basicConfig(level=logging.DEBUG)

async def fetch_company_data(linkedin_url: str) -> Dict[str, Any]:
    """
    Fetch LinkedIn profile data using the RapidAPI LinkedIn Profile Data API
    """
    headers = {
        "x-rapidapi-key":  "3329d84e71mshac6b7e8139be977p13e20cjsn132438b1addc",
        "x-rapidapi-host": "fresh-linkedin-profile-data.p.rapidapi.com"
    }
    
    querystring = {"linkedin_url": linkedin_url}
    company_details = []
    
    # Define the endpoints to fetch data from
    endpoints = ['get-company-by-linkedinurl', 'get-company-posts']
    
    # Fetch data from each endpoint
    for endpoint in endpoints:
        url = f"https://fresh-linkedin-profile-data.p.rapidapi.com/{endpoint}"
        response = requests.get(url, headers=headers, params=querystring)
        logging.debug(f"Response from {endpoint}: {response.status_code}, {response.text}")
        
        if response.status_code != 200:
            error_message = f"API request failed for endpoint '{endpoint}' with status code {response.status_code}: {response.text}"
            logging.error(error_message)
            raise Exception(error_message)
        
        company_details.append(response.json())
    
    # Extract and structure the profile data
    extracted_profile = extract_details(company_details)
    return extracted_profile


def extract_details(data: List[Dict[str, Any]]) -> Dict[str, Any]:
    """
    Extract relevant details from the company LinkedIn API response
    """
    extracted_data = {
        "name": "",
        "employee_count": 0,
        "employee_range": "",
        "follower_count": 0,
        "funding_info": {},
        "city": "",
        "industries": [],
        "specialties": "",
        "posts": []
    }
    
    # Extract company profile data
    if len(data) > 0 and "data" in data[0]:
        profile = data[0]["data"]
        extracted_data.update({
            "name": profile.get("company_name", ""),
            "employee_count": profile.get("employee_count", 0),
            "employee_range": profile.get("employee_range", ""),
            "follower_count": profile.get("follower_count", 0),
            "funding_info": profile.get("funding_info", {}),
            "city": profile.get("hq_city", ""),
            "industries": profile.get("industries", []),
            "specialties": profile.get("specialties", "")
        })
    
    # Extract posts data
    if len(data) > 1 and "data" in data[1]:
        posts = data[1]["data"]
        extracted_data["posts"] = [
            {
                "posted": post.get("posted", ""),
                "text": post.get("text", ""),
                "num_comments": post.get("num_comments", 0),
                "num_likes": post.get("num_likes", 0),
                "num_reposts": post.get("num_reposts", 0),
                "post_url": post.get("url", "")
            }
            for post in posts
        ]
    
    return extracted_data
