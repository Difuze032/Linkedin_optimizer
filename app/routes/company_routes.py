from fastapi import APIRouter, HTTPException
from typing import Dict, Any
from pydantic import BaseModel
from app.services.company_services.li_company_api import fetch_company_data
from app.services.company_services.co_analyzer import analyze_company_profile
from app.services.company_services.co_recommend import get_company_recommendation
from app.services.userservices.posts_suggestion import suggest_posts

router = APIRouter(prefix="/api", tags=["Company Profile"])

class LinkedInURLInput(BaseModel):
    linkedin_url: str

class SectionRecommendationInput(BaseModel):
    section_name: str
    current_content: str


@router.post("/get-company-data")
async def get_company_data(input_data: LinkedInURLInput):
    try:
        company_data = await fetch_company_data(input_data.linkedin_url)
        return {"status": "success", "data": company_data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch company data: {str(e)}")


@router.post("/analyze-company/")
async def analyze_company(input_data: Dict[str, Any]):
    try:
        analysis_results = analyze_company_profile(input_data)
        return {"status": "success", "data": analysis_results}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")


@router.post("/generate-co-recommendation")
async def generate_recommendation(input_data: SectionRecommendationInput):
    """Generate AI recommendation for a specific LinkedIn profile section"""
    try:
        recommendation = await get_company_recommendation(
            input_data.section_name, input_data.current_content
        )
        return {"status": "success", "data": recommendation}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate recommendation: {str(e)}")


@router.post("/co_post_analysis")
async def post_analysis(input_data: Dict[str, Any]):
    """
    Analyze a LinkedIn profile and provide section scores.
    """
    try:
        analysis_results = analyze_company_profile(input_data)  # No await
        top_hashtags = analysis_results["top_4_hashtags"]
        posts_suggestions = await suggest_posts(top_hashtags)
        return {"status": "success", "data": posts_suggestions}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")