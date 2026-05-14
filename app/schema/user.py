from pydantic import BaseModel
from pydantic import EmailStr 
from datetime import datetime
from typing import Optional

class UserBase(BaseModel):
    username: str
    email: EmailStr
    linkedin_url: Optional[str] = None
    # password: str  # Removed for response safety

class TokenSchema(BaseModel):
    access_token: str
    refresh_token: str

class changepassword(BaseModel):
    email:str
    old_password:str
    new_password:str


class TokenCreate(BaseModel):
    user_id:str
    access_token:str
    refresh_token:str
    status:bool
    created_date:datetime


# class UserBase(BaseModel):
#     email: EmailStr
#     username: str

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: str  # Changed from int to str to match SQLAlchemy model
    is_verified: bool

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: str | None = None

class OTPVerify(BaseModel):
    email: EmailStr
    otp: str

class OTPResponse(BaseModel):
    message: str 

class LoginRequest(BaseModel):
    username: str
    password: str