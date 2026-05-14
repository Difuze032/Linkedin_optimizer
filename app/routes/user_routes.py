from fastapi import APIRouter, HTTPException,Query,Depends
from typing import Dict, Any , Optional
from pydantic import BaseModel
from app.database.db import get_db
from sqlalchemy.orm import Session
from app.schema import linkedin_data as linkedin_schemas

from app.services.userservices.linkedin_api import fetch_linkedin_profile
from app.services.userservices.analyzer import analyze_profile
from app.services.userservices.recommendations import generate_section_recommendation
from app.services.userservices.posts_suggestion import suggest_posts
from app.services.userservices.post_status import get_post_analysis
from app.services.userservices.filtered_post import filter_posts
from app.database.db_service import get_linkedin_url_from_db
from app.services.userservices.engagements import get_engagement_stats


router = APIRouter(prefix="/api", tags=["User Profile"])

class LinkedInURLInput(BaseModel):
    linkedin_url: str

class SectionRecommendationInput(BaseModel):
    section_name: str
    current_content: str


# @router.post("/linkedin-profile")
# async def get_linkedin_profile(id: str, db: Session = Depends(get_db)):
#     linkedin_url = get_linkedin_url_from_db(db, id)

#     print("linkedin_url -- ", linkedin_url)
#     try:
#         profile_data = await fetch_linkedin_profile(linkedin_url)
#         return {"status": "success", "data": profile_data}
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=f"Failed to fetch profile: {str(e)}")


@router.post("/fetch-profile")
async def fetch_profile(input_data: LinkedInURLInput):
    """
    Fetch LinkedIn profile data using the provided URL.
    """
    try:
        profile_data = await fetch_linkedin_profile(input_data.linkedin_url)
        return {"status": "success", "data": profile_data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch profile: {str(e)}")


@router.post("/analyze-profile")
async def analyze_profile_route(input_data: Dict[str, Any]):
    """
    Analyze a LinkedIn profile and provide section scores.
    """
    try:
        analysis_results = analyze_profile(input_data)
        return {"status": "success", "data": analysis_results}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")


@router.post("/post_analysis")
async def post_analysis(input_data: Dict[str, Any]):
    """
    Analyze a LinkedIn profile and provide section scores.
    """
    try:
        analysis_results = analyze_profile(input_data)  # No await
        top_hashtags = analysis_results["top_4_hashtags"]
        posts_suggestions = await suggest_posts(top_hashtags)
        return {"status": "success", "data": posts_suggestions}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")


@router.post("/generate-recommendation")
async def generate_recommendation(input_data: SectionRecommendationInput):
    """Generate AI recommendation for a specific LinkedIn profile section"""
    try:
        recommendation = await generate_section_recommendation(
            input_data.section_name, input_data.current_content
        )
        return {"status": "success", "data": recommendation}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate recommendation: {str(e)}")


@router.post("/user_post_status")
async def get_post_status(input_data: Dict[str, Any]):
    try:
        status = await get_post_analysis(input_data)
        return {"status": "success", "data": status}
    except:
        raise HTTPException(status_code=500, detail="Not Able to Analyze post Analytics")
    


@router.post("/filter-posts/")
async def get_filtered_posts(
    input_data: Dict[str, Any],
    start_date: Optional[str] = Query(None, description="Start date in YYYY-MM-DD format"),
    end_date: Optional[str] = Query(None, description="End date in YYYY-MM-DD format"),
    min_likes: int = Query(0, description="Minimum number of likes"),
    min_comments: int = Query(0, description="Minimum number of comments"),
    min_reposts: int = Query(0, description="Minimum number of reposts")
):
    """
    API endpoint to filter LinkedIn posts dynamically.
    """
    filtered_posts = await filter_posts(
        input_data.dict(),
        start_date=start_date,
        end_date=end_date,
        min_likes=min_likes,
        min_comments=min_comments,
        min_reposts=min_reposts
    )

    return {"filtered_posts": filtered_posts}




@router.post("/user_avg_likes")
async def get_user_avg_likes(input_data: Dict[str, Any]):
    try:
        stats = await get_engagement_stats(input_data)

        return {"staus" : "success" , "data" : stats}
        
    except:
        raise HTTPException(status_code=500 , detail= "Not able to get the post stats")












