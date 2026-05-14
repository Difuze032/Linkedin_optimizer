# from fastapi import FastAPI, HTTPException
# from fastapi.middleware.cors import CORSMiddleware
# import uvicorn
# from typing import Dict, List, Optional, Any
# from pydantic import BaseModel
# import logging 

# from app.services.userservices.linkedin_api import fetch_linkedin_profile
# from app.services.userservices.analyzer import analyze_profile
# from app.services.userservices.profile_extractor import extract_details
# from app.services.userservices.recommendations import generate_section_recommendation
# from app.services.userservices.posts_suggestion import suggest_posts
# from app.services.userservices.post_status import get_post_analysis



# from app.services.company_services.li_company_api import fetch_company_data
# from app.services.company_services.co_analyzer import analyze_company_profile
# from app.services.company_services.co_recommend import get_company_recommendation


# app = FastAPI(title="LinkedIn Profile Analyzer API")

# # Add CORS middleware
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],  # Adjust in production
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# class LinkedInURLInput(BaseModel):
#     linkedin_url: str

# class SectionRecommendationInput(BaseModel):
#     section_name: str
#     current_content: str

# class ProfileDataInput(BaseModel):
#     profile_data: Dict[str, Any]

# class CompanyDataInput(BaseModel):
#     company_data: Dict[str,Any]


# # Configure logging
# logging.basicConfig(level=logging.DEBUG)

# app = FastAPI(title="LinkedIn Profile Analyzer API")

# # Add CORS middleware
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],  # Adjust in production
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# class LinkedInURLInput(BaseModel):
#     linkedin_url: str

# @app.get("/")
# def read_root():
#     return {"message": "Welcome to the LinkedIn Profile Analyzer API"}

# '''---------------------------------------------- User Profile Data ---------------------------------------------'''

# @app.post("/api/fetch-profile")
# async def fetch_profile(input_data: LinkedInURLInput):
#     """
#     Fetch LinkedIn profile data using the provided URL.
#     """
#     try:
#         profile_data = await fetch_linkedin_profile(input_data.linkedin_url)
        
#         return {"status": "success", "data": profile_data}
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=f"Failed to fetch profile: {str(e)}")
    


# @app.post("/api/analyze-profile")
# async def analyze_profile_route(input_data: Dict[str ,Any]):
#     """
#     Analyze a LinkedIn profile and provide section scores.
#     """
#     try:
#         analysis_results = analyze_profile(input_data)
        
#         return {
#             "status": "success",
#             "data": analysis_results,
#         }
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")
    
    

# @app.post("/api/post_analysis")
# async def post_analysis(input_data: Dict[str ,Any]):
#     """
#     Analyze a LinkedIn profile and provide section scores.
#     """
#     try:
#         analysis_results = analyze_profile(input_data)  # No await

#         top_hashtags = analysis_results["top_4_hashtags"]


#         posts_suggestions = await suggest_posts(top_hashtags)
        
#         return {
#             "status": "success",
#             "data": posts_suggestions,
#         }
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")
    

    
# @app.post("/api/generate-recommendation")
# async def generate_recommendation(input_data: SectionRecommendationInput):
#     """Generate AI recommendation for a specific LinkedIn profile section"""
#     try:
#         recommendation = await generate_section_recommendation(
#             input_data.section_name, 
#             input_data.current_content
#         )
#         return {"status": "success", "data": recommendation}
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=f"Failed to generate recommendation: {str(e)}")
    

# @app.post("/api/user_post_status")
# async def get_post_status(input_data : Dict[str, Any]):

#     try:
      
#       status =  await get_post_analysis(input_data)
#       return {"status":"success" , "data":status}
#     except:
#         raise HTTPException(status_code=500 , detail="Not Able to Analyze post Analytics")



# ''''----------------------------------------------Companies Data ----------------------------------------------'''


# @app.post("/api/get-company-data")
# async def get_company_data(input_data:LinkedInURLInput):

#     try:
#         company_data = await fetch_company_data(input_data.linkedin_url)
#         return {"status":"sucess" , "data" : company_data}
#     except Exception as e:
#         return HTTPException(status_code=500 , detail= f"Failed to fetch company data : {str(e)}")
    

# @app.post("/api/analyze-company/")
# async def analyze_company(input_data: Dict[str , Any]):

#     try:
#         analysis_results = analyze_company_profile(input_data)
        
#         return {
#             "status": "success",
#             "data": analysis_results,
#         }
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")
    

# @app.post("/api/generate-co-recommendation")
# async def generate_recommendation(input_data: SectionRecommendationInput):
#     """Generate AI recommendation for a specific LinkedIn profile section"""
#     try:
#         recommendation = await get_company_recommendation(
#             input_data.section_name, 
#             input_data.current_content
#         )
#         return {"status": "success", "data": recommendation}
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=f"Failed to generate recommendation: {str(e)}")
    


# @app.post("/api/co_post_analysis")
# async def post_analysis(input_data: Dict[str ,Any]):
#     """
#     Analyze a LinkedIn profile and provide section scores.
#     """
#     try:
#         analysis_results = analyze_company_profile(input_data)  # No await

#         top_hashtags = analysis_results["top_4_hashtags"]


#         posts_suggestions = await suggest_posts(top_hashtags)
        
#         return {
#             "status": "success",
#             "data": posts_suggestions,
#         }
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")
    


# if __name__ == "__main__":
#     uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)


from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import logging

# Import routers
from app.routes.user_routes import router as user_router
from app.routes.company_routes import router as company_router
from app.routes.auth_router import router as auth_router

app = FastAPI(title="LinkedIn Profile Analyzer API")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(level=logging.DEBUG)

# Include routers
app.include_router(user_router)
app.include_router(company_router)
app.include_router(auth_router)



@app.get("/")
def read_root():
    return {"message": "Welcome to the LinkedIn Profile Analyzer API"}


if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8001, reload=True)