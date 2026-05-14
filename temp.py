# Temporary file for LinkedIn activity monitoring

from email.message import EmailMessage
from smtplib import SMTP
import json
import os
from datetime import datetime, timedelta
import time
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Load JSON data
def load_json(file_path: str):
    """Loads and returns JSON data from the specified file."""
    try:
        with open(file_path, "r", encoding='utf-8') as file:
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
def send_notification(email: str, name: str, post_date: str):
    """Sends an email notification for LinkedIn inactivity."""
    smtp_user = os.getenv("SMTP_USER")
    smtp_password = os.getenv("SMTP_PASSWORD")
    smtp_host = os.getenv("SMTP_HOST", "smtp.gmail.com")
    smtp_port = int(os.getenv("SMTP_PORT", "587"))
    
    if not smtp_user or not smtp_password:
        print("Error: SMTP credentials not found in environment variables")
        return
    
    msg = EmailMessage()
    msg["From"] = smtp_user
    msg["To"] = email
    msg["Subject"] = "LinkedIn Inactivity Notification"
    msg.set_content(
        f"Hi {name},\n\nYou haven't posted on LinkedIn since {post_date}. It's been more than a week. Time to share something new!"
    )

    try:
        with SMTP(smtp_host, smtp_port) as smtp:
            smtp.starttls()
            smtp.login(smtp_user, smtp_password)
            smtp.send_message(msg)
            print(f"Notification sent to {name}!")
    except Exception as e:
        print(f"Failed to send email: {e}")


# Check LinkedIn activity
def check_linkedin_activity():
    """Checks LinkedIn activity and sends notifications if inactive for over a week."""
    print("Running LinkedIn activity check...")

    file_path = "aman_data.json"  # Your LinkedIn JSON data file path
    latest_post_date = get_latest_post_date(file_path)

    if latest_post_date:
        current_date = datetime.now()

        # Send notification if inactive for over a week
        if (current_date - latest_post_date) > timedelta(days=7):
            recipient_email = os.getenv("NOTIFICATION_EMAIL", "user@example.com")
            recipient_name = os.getenv("NOTIFICATION_NAME", "User")
            
            send_notification(
                email=recipient_email,
                name=recipient_name,
                post_date=latest_post_date.strftime("%Y-%m-%d %H:%M:%S")
            )
        else:
            print("User has posted recently. No notification needed.")
    else:
        print("No valid post date found.")


# Run the script continuously with sleep intervals
if __name__ == "__main__":
    interval = 1800  # Check every 30 minutes (1800 seconds)
    
    print("Starting LinkedIn activity checker...")
    while True:
        check_linkedin_activity()
        print(f"Sleeping for {interval} seconds...")
        time.sleep(interval)
