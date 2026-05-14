import requests
import os 
from groq import Groq 
from typing import List


GROQ_API_KEY = os.getenv("GROQ_API_KEY")
if not GROQ_API_KEY:
    raise ValueError("GROQ_API_KEY environment variable is not set")

client = Groq(api_key=GROQ_API_KEY)

def generate_post_suggestions(post_data:str) -> str:
    """
    Send the section data to the LLM model for evaluation.
    Returns a score and improvement suggestions.

    """
    prompt = f"""
Analyze the provided LinkedIn trend data {post_data} and generate 5 high-impact LinkedIn post ideas that align with these current trends. Follow these steps:

1. First, identify the main themes, industries, and content types present in the trending data
2. For each post idea:
   - Create a compelling headline (5-8 words)
   - Write 40-50 words of detailed content that directly references specific elements from the trend data
   - Include relevant terminology, concepts, or strategies mentioned in the trending posts
   - Suggest 2-3 relevant hashtags tailored to the specific topic
   - Include a clear call-to-action designed to maximize engagement

Adapt each post idea to match the style and approach of the most successful content in the trend data, whether that involves:
- Professional development strategies
- Industry-specific insights or analysis
- Personal experiences or storytelling
- Technical expertise or thought leadership
- Current events or timely discussions
- Career advice or workplace observations

Format each suggestion as a complete, ready-to-post LinkedIn update that would drive engagement through questions, insights, or professional storytelling that feels authentic and relevant to the identified trending topics.
"""
    

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",  
        messages=[
            {"role": "system", "content": "You are a LinkedIn profile optimization expert."},
            {"role": "user", "content": prompt}
        ]
    )
    
    return response.choices[0].message.content


async def suggest_posts(hashtags : List) -> List:
    
    post_data = get_post_data(hashtags)

    suggestions = generate_post_suggestions(post_data)
        
    return suggestions
    


def get_post_data(hashtags: List) -> List:

    print(f"Hi I am Top 4 HASHTAG {hashtags}")

    hashtag = hashtags[0]
    print(f"Hii i am Hashtag --- {hashtags}")
    posts_data = []

    url = "https://li-data-scraper.p.rapidapi.com/search-posts-by-hashtag"

    payload = {
        "hashtag": f"{hashtag}",
        "sortBy": "REV_CHRON",
        "start": "0",
        "paginationToken": ""
    }
    headers = {
        "x-rapidapi-key": "82446c7fc8mshd25c282a929b048p1305b4jsn03b4806dc398",
        "x-rapidapi-host": "li-data-scraper.p.rapidapi.com",
        "Content-Type": "application/json"
    }

    response = requests.post(url, json=payload, headers=headers)

    posts = response.json()
    print(f"Here is our Posts {posts}")
    posts = posts['data']
    posts = posts['items']

    # Limit to the first 2 posts
    posts = posts[0:2]

    # Append each post to the posts_data list
    for i in posts:
            posts_data.append(i['text'])


    return posts_data




