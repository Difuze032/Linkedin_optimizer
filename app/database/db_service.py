from sqlalchemy.orm import Session
from typing import Optional
from app.models.user_db import User

def get_linkedin_url_from_db(db: Session, id: str) -> Optional[str]:
    profile = db.query(User).filter(User.id == id).first()
    if profile:
        print("LINKEDIN_URL -- ", profile.linkedin_url)
        return profile.linkedin_url
    return None