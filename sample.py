# Sample file for testing engagement statistics

from fastapi import FastAPI
from fastapi.responses import JSONResponse
import json
import uvicorn

app = FastAPI()


@app.get("/")
def read_root():
    return {"message": "welcome to Like Counts"}

# Load JSON data
with open("aman_data.json", "r", encoding="utf-8") as file:
    data = json.load(file)

# Extract posts
posts = data['data']['posts']

@app.get("/engagement-stats")
def get_engagement_stats():
    total_posts = len(posts)

    total_likes = sum(post['num_likes'] for post in posts)
    total_comments = sum(post['num_comments'] for post in posts)
    total_reposts = sum(post['num_reposts'] for post in posts)
    total_interests = sum(post['num_interests'] for post in posts)

    avg_likes = round(total_likes / total_posts, 2) if total_posts else 0
    avg_comments = round(total_comments / total_posts, 2) if total_posts else 0
    avg_reposts = round(total_reposts / total_posts, 2) if total_posts else 0
    avg_interests = round(total_interests / total_posts, 2) if total_posts else 0

    stats = {
        "total_posts": total_posts,
        "total_engagements": {
            "likes": total_likes,
            "comments": total_comments,
            "reposts": total_reposts,
            "interests": total_interests
        },
        "average_engagement_per_post": {
            "likes": avg_likes,
            "comments": avg_comments,
            "reposts": avg_reposts,
            "interests": avg_interests
        }
    }

    return JSONResponse(content=stats)

if __name__ == "__main__":
    uvicorn.run("sample:app", host="127.0.0.1", port=8000, reload=True)
