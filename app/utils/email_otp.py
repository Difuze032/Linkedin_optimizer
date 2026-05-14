import smtplib
from email.message import EmailMessage
import pyotp
from datetime import datetime, timedelta

def generate_otp():
    secret = pyotp.random_base32()
    totp = pyotp.TOTP(secret)
    return totp.now(), secret

def send_otp_email(email: str, otp: str):
    sender_email = "hj611835@gmail.com"
    sender_password = "ocrh zqoe bxkd hyhx"

    msg = EmailMessage()
    msg.set_content(f"Your OTP is: {otp}")
    msg["Subject"] = "Your Registration OTP"
    msg["From"] = sender_email
    msg["To"] = email

    with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
        server.login(sender_email, sender_password)
        server.send_message(msg)

    return True

def is_otp_valid(otp_created_at: datetime, otp: str, user_input: str) -> bool:
    if not otp_created_at or not otp:
        return False
    
    # Check if OTP is expired (1 minute)
    if datetime.utcnow() - otp_created_at > timedelta(minutes=1):
        return False
    
    return otp == user_input 