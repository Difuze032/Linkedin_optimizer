from datetime import datetime, timedelta
from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from app.database.db import get_db , init_db
import app.models.user_db as models
import app.schema.user as schemas
import app.core.jwt as utils
import app.utils.email_otp as email_otp

router = APIRouter(prefix="/api", tags=["Authentication"])

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")


async def get_current_user(
    token: Annotated[str, Depends(oauth2_scheme)],
    db: Session = Depends(get_db),
):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    token_data = utils.verify_token(token, credentials_exception)
    user = db.query(models.User).filter(models.User.username == token_data.username).first()
    if user is None:
        raise credentials_exception
    return user


@router.on_event("startup")
def on_startup():
    init_db()


@router.post("/register", response_model=schemas.OTPResponse)
def register_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    # Check if user already exists
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    db_user = db.query(models.User).filter(models.User.username == user.username).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Username already taken")

    
    otp, _ = email_otp.generate_otp()
    email_otp.send_otp_email(user.email, otp)

    
    hashed_password = utils.get_hashed_password(user.password)

    db_user = models.User(
        email=user.email,
        username=user.username,
        linkedin_url=user.linkedin_url,
        hashed_password=hashed_password,
        otp=otp,
        otp_created_at=datetime.utcnow(),
        is_verified=False
    )
    
    db.add(db_user)
    db.commit()

    return {"message": "OTP sent to your email"}


@router.post("/verify-otp", response_model=schemas.User)
def verify_otp(otp_data: schemas.OTPVerify, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == otp_data.email).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    if user.is_verified:
        raise HTTPException(status_code=400, detail="User already verified")

    if not email_otp.is_otp_valid(user.otp_created_at, user.otp, otp_data.otp):
        raise HTTPException(status_code=400, detail="Invalid or expired OTP")

    # Mark user as verified
    user.is_verified = True
    user.otp = None
    user.otp_created_at = None
    db.commit()
    db.refresh(user)

    return user



@router.post("/login", response_model=schemas.TokenSchema)
async def login_for_access_token(
    form_data: schemas.LoginRequest,
    db: Session = Depends(get_db),
):
    user = db.query(models.User).filter(models.User.username == form_data.username).first()
    if not user or not utils.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    if not user.is_verified:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Please verify your email first",
            headers={"WWW-Authenticate": "Bearer"},
        )

    access_token_expires = timedelta(minutes=utils.ACCESS_TOKEN_EXPIRE_MINUTES)
    refresh_token_expires = timedelta(days=utils.REFRESH_TOKEN_EXPIRE_DAYS)
    access_token = utils.create_access_token(subject=user.username, expires_delta=access_token_expires)
    refresh_token = utils.create_refresh_token(subject=user.username, expires_delta=refresh_token_expires)
    
    return {
        "access_token": access_token,
        "refresh_token": refresh_token,
    }








# @router.get("/users/me", response_model=schemas.User)
# async def read_users_me(current_user: Annotated[models.User, Depends(get_current_user)]):
#     return current_user