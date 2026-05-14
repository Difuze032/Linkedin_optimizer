from aiosmtplib import send
from email.message import EmailMessage
import asyncio
import json
from datetime import datetime, timedelta
from apscheduler.schedulers.background import BackgroundScheduler
from apscheduler.triggers.interval import IntervalTrigger
from fastapi import FastAPI

# Load JSON data
def load_json(file_path: str):
    """Loads and returns JSON data from the specified file."""
    try:
        with open(file_path, "r") as file:
            data = json.load(file)
            return data
    except Exception as e:
        print(f"Error loading JSON file: {e}")
        return None


# Extract latest post date from the JSON file
def get_latest_post_date(file_path: str):
    """Extracts and returns the latest post date from the JSON file."""
    data = load_json(file_path)

    if not data or data.get("status") != "success":
        print("Invalid or empty JSON data.")
        return None

    profile_data = data.get("data")
    
    # Ensure 'latest_post_date' exists
    latest_post_date_str = profile_data.get("latest_post_date")
    if latest_post_date_str:
        try:
            latest_post_date = datetime.strptime(latest_post_date_str, "%Y-%m-%d %H:%M:%S")
            return latest_post_date
        except ValueError as e:
            print(f"Error parsing date: {e}")
            return None
    else:
        print("No latest post date found.")
        return None


# Send notification email
async def send_notification(email: str, name: str, post_date: str):
    """Sends an email notification for LinkedIn inactivity."""
    msg = EmailMessage()
    msg["From"] = "your-email@example.com"
    msg["To"] = email
    msg["Subject"] = "LinkedIn Inactivity Notification"
    msg.set_content(
        f"Hi {name},\n\nYou haven't posted on LinkedIn since {post_date}. It's been more than a week. Time to share something new!"
    )

    try:
        await send(
            msg,
            hostname="smtp.gmail.com",
            port=587,
            username="hj611835@gmail.com",
            password="ocrh zqoe bxkd hyhx",
            start_tls=True
        )
        print(f"Notification sent to {name}!")
    except Exception as e:
        print(f"Failed to send email: {e}")


# Check LinkedIn activity
async def check_linkedin_activity():
    """Checks LinkedIn activity and sends notifications if inactive for over a week."""
    print("Running LinkedIn activity check...")

    file_path = "aman_data.json"
    
    # Get the latest post date
    latest_post_date = get_latest_post_date(file_path)

    if latest_post_date:
        current_date = datetime.now()
        
        # Send notification if inactive for over a week
        if (current_date - latest_post_date) > timedelta(days=7):
            await send_notification(
                email="harshjaiswal.stevesai@gmail.com",
                name="Prem Mishra",
                post_date=latest_post_date.strftime("%Y-%m-%d %H:%M:%S")
            )
        else:
            print("User has posted recently. No notification needed.")
    else:
        print("No valid post date found.")


# APScheduler Setup
scheduler = BackgroundScheduler()
scheduler.add_job(
    func=lambda: asyncio.run(check_linkedin_activity()),
    trigger=IntervalTrigger(minutes=30)  # Check every 30 minutes
)
scheduler.start()

print("LinkedIn activity checker running...")

# FastAPI Route
app = FastAPI()

@app.get("/")
async def root():
    return {"message": "LinkedIn Scheduler Running"}
