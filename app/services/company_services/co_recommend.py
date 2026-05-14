import os
from typing import Dict, Any
from groq import Groq
import json

# Initialize Groq client
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
if not GROQ_API_KEY:
    raise ValueError("GROQ_API_KEY environment variable is not set")
client = Groq(api_key=GROQ_API_KEY)

async def get_company_recommendation(section_name: str, current_content: str) -> Dict[str, Any]:
    """
    Generate AI recommendations for improving a specific company LinkedIn profile section
    """
    # Customize prompts based on section type
    prompts = {
        "company_name": "Ensure the company name is clear, professional, and aligns with branding best practices. Suggest improvements if necessary.",
        
        "description": "Craft a compelling company description that highlights its mission, values, and unique selling points. Ensure clarity, engagement, and the use of relevant keywords.",
        
        "industries": "Suggest industry classifications that best align with the company's focus and market positioning. Ensure relevance and accuracy.",
        
        "specialties": "Recommend key specialties that define the company's expertise, ensuring alignment with industry trends and business objectives.",
        
        "funding_info": "Analyze the company's funding information and suggest improvements in presentation or additional details that could strengthen credibility.",
        
        "posts": "Generate an engaging LinkedIn post that highlights company achievements, industry insights, or events. Ensure it is engaging and optimized for reach and interaction."
    }
    
    # Get the appropriate prompt or use a default
    prompt_template = prompts.get(
        section_name, 
        f"Provide recommendations to improve this company LinkedIn {section_name} section."
    )
    
    # Create the full prompt
    full_prompt = f"""
    {prompt_template}
    
    Current content:
    {current_content}
    
    Your task:
    1. Analyze the strengths and weaknesses of the current content
    2. Provide a completely rewritten, improved version
    3. Explain 3-4 specific improvements you made and why they enhance the company profile
    
    Format your response as JSON with these keys:
    - "analysis": Brief analysis of the current content
    - "improved_content": Your rewritten version
    - "key_improvements": List of specific improvements made
    """
    
    # Send to LLM
    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {"role": "system", "content": "You are a LinkedIn company profile optimization expert helping businesses improve their presence to attract clients and investors. Provide detailed, actionable recommendations in JSON format."},
            {"role": "user", "content": full_prompt}
        ],
        response_format={"type": "json_object"}
    )
    
    # Extract and parse JSON response
    recommendation_text = response.choices[0].message.content
    
    # Ensure we return at least a basic structure if parsing fails
    try:
        recommendation = json.loads(recommendation_text)
    except:
        recommendation = {
            "analysis": "Unable to analyze current content",
            "improved_content": "Error generating recommendation",
            "key_improvements": ["Error processing recommendation"]
        }
    
    return recommendation