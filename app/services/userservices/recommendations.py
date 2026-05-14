import os
from typing import Dict, Any
from groq import Groq

# Initialize Groq client
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
if not GROQ_API_KEY:
    raise ValueError("GROQ_API_KEY environment variable is not set")
client = Groq(api_key=GROQ_API_KEY)

async def generate_section_recommendation(section_name: str, current_content: str) -> Dict[str, Any]:
    """
    Generate AI recommendations for improving a specific LinkedIn profile section
    """
    # Customize prompts based on section type
    prompts = {
        "headline": "Create an attention-grabbing LinkedIn headline that showcases professional identity, expertise, and value proposition. Make it concise, specific, and impactful.",
        
        "about": "Craft a compelling LinkedIn About section that tells a professional story, highlights key achievements, showcases personality, and includes relevant keywords. Include a clear value proposition and call-to-action.",
        
        "experience": "Improve this LinkedIn experience section with stronger accomplishments, quantifiable results, relevant keywords, and a clearer demonstration of career progression. Focus on impact, not just responsibilities.",
        
        "skills": "Recommend a strategic set of LinkedIn skills that balance technical expertise, soft skills, and industry-specific knowledge. Prioritize skills that align with career goals and are in-demand in the industry.",
        
        "posts":  "Generate an engaging LinkedIn post that provides valuable insights, shares industry trends, or highlights personal experiences. Make it thought-provoking, authentic, and optimized for engagement. Include a strong hook, clear message, and a call-to-action to encourage interaction."
    }
    
    # Get the appropriate prompt or use a default
    prompt_template = prompts.get(
        section_name, 
        f"Provide recommendations to improve this LinkedIn {section_name} section."
    )
    
    # Create the full prompt
    full_prompt = f"""
    {prompt_template}
    
    Current content:
    {current_content}
    
    Your task:
    1. Analyze the strengths and weaknesses of the current content
    2. Provide a completely rewritten, improved version
    3. Explain 3-4 specific improvements you made and why they enhance the profile
    
    Format your response as JSON with these keys:
    - "analysis": Brief analysis of the current content
    - "improved_content": Your rewritten version
    - "key_improvements": List of specific improvements made
    """
    
    # Send to LLM
    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {"role": "system", "content": "You are a LinkedIn profile optimization expert helping professionals improve their profiles to attract recruiters and opportunities. Provide detailed, actionable recommendations in JSON format."},
            {"role": "user", "content": full_prompt}
        ],
        response_format={"type": "json_object"}
    )
    
    # Extract and parse JSON response
    recommendation_text = response.choices[0].message.content
    
    # Ensure we return at least a basic structure if parsing fails
    try:
        import json
        recommendation = json.loads(recommendation_text)
    except:
        recommendation = {
            "analysis": "Unable to analyze current content",
            "improved_content": "Error generating recommendation",
            "key_improvements": ["Error processing recommendation"]
        }
    
    return recommendation