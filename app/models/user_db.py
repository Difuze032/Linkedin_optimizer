from sqlalchemy import Column , Integer , String, Boolean, DateTime
from sqlalchemy_utils import EmailType
from app.database.db import Base
from datetime import datetime
from sqlalchemy.dialects.postgresql import UUID
import uuid





class User(Base):
    __tablename__ = "users"

    id = Column(String(100), primary_key=True, default=lambda: str(uuid.uuid4()))
    email = Column(String(100), unique=True, index=True)
    username = Column(String(30), nullable=False, index=True)
    linkedin_url = Column(String(200), nullable=True)
    hashed_password = Column(String(200))
    otp = Column(String(6), nullable=True)
    otp_created_at = Column(DateTime, nullable=True)
    is_verified = Column(Boolean, default=False) 




class TokenTable(Base):
    __tablename__ = "token"
    user_id = Column(Integer)
    access_toke = Column(String(450), primary_key=True)
    refresh_toke = Column(String(450),nullable=False)
    status = Column(Boolean)
    created_date = Column(DateTime, default=datetime.now)