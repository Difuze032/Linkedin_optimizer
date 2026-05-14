from pydantic import BaseModel, HttpUrl
from typing import List, Dict, Any, Optional

class LinkedInURLInput(BaseModel):
    linkedin_url: str

class SectionRecommendationInput(BaseModel):
    section_name: str
    current_content: str

class ProfileDataInput(BaseModel):
    profile_data: Dict[str, Any]

class CompanyDataInput(BaseModel):
    company_data: Dict[str,Any]

class ExperienceItem(BaseModel):
    title: Optional[str] = None
    company: Optional[str] = None
    date_range: Optional[str] = None
    duration: Optional[str] = None
    company_industry: Optional[str] = None
    company_linkedin_url: Optional[str] = None
    location: Optional[str] = None
    job_type: Optional[str] = None
    skills: Optional[str] = None
    description: Optional[str] = None

class PostItem(BaseModel):
    posted: Optional[str] = None
    text: Optional[str] = None
    num_comments: Optional[int] = 0
    num_likes: Optional[int] = 0
    num_reposts: Optional[int] = 0
    num_interests: Optional[int] = 0
    post_url: Optional[str] = None

class LinkedInProfile(BaseModel):
    full_name: Optional[str] = None
    linkedin_url: Optional[str] = None
    about: Optional[str] = None
    headline: Optional[str] = None
    job_title: Optional[str] = None
    profile_image_url: Optional[str] = None
    follower_count: Optional[int] = 0
    experience: Optional[List[ExperienceItem]] = []
    certificates: Optional[List[Any]] = []
    skills: Optional[List[str]] = []
    education: Optional[List[Any]] = []
    publications: Optional[List[Any]] = []
    recent_activity_time: Optional[str] = None
    latest_post_date: Optional[str] = None
    posts: Optional[List[PostItem]] = []

class SectionRecommendation(BaseModel):
    analysis: str
    improved_content: str
    key_improvements: List[str]


class FundingInfo(BaseModel):
    crunchbase_url: Optional[str] = None
    last_funding_round_amount: Optional[str] = None
    last_funding_round_currency: Optional[str] = None
    last_funding_round_month: Optional[str] = None
    last_funding_round_type: Optional[str] = None
    last_funding_round_year: Optional[str] = None
    num_funding_rounds: Optional[int] = None

class PostItem(BaseModel):
    posted: Optional[str] = None
    text: Optional[str] = None
    num_comments: Optional[int] = 0
    num_likes: Optional[int] = 0
    num_reposts: Optional[int] = 0
    post_url: Optional[str] = None

class CompanyProfile(BaseModel):
    company_name: Optional[str] = None
    employee_count: Optional[int] = 0
    employee_range: Optional[str] = None
    follower_count: Optional[int] = 0
    funding_info: Optional[FundingInfo] = None
    city: Optional[str] = None
    industries: Optional[List[str]] = []
    specialties: Optional[str] = None
    description: Optional[str] = None
    latest_post_date: Optional[str] = None
    posts: Optional[List[PostItem]] = []

# class SectionRecommendation(BaseModel):
#     analysis: str
#     improved_content: str
#     key_improvements: List[str]