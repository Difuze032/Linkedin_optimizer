import json
from datetime import datetime
from collections import defaultdict
from pathlib import Path
from typing import Dict , Any





async def get_post_analysis(input_data : Dict[str, Any]):
    """Process JSON data to calculate monthly trends."""

    data = input_data["data"]

    data = data['posts']
    
    monthly_data = defaultdict(lambda: {"likes": 0, "comments": 0})
    
    for entry in data:
        
        timestamp = entry.get("posted" , 0)
        print(f"time Stamp {timestamp}")  
        if not timestamp:
            continue
        
        date_obj = datetime.fromisoformat(timestamp)
        month_key = date_obj.strftime("%Y-%m")  
        print(f"Month Key {month_key}")

        monthly_data[month_key]["likes"] += entry.get("num_likes", 0)
        monthly_data[month_key]["comments"] += entry.get("num_comments", 0)

    
    sorted_months = sorted(monthly_data.keys())
    processed_data = [{"month": month, **monthly_data[month]} for month in sorted_months]
    print("Monthly Data" , monthly_data)

    return calculate_trend(processed_data)

def calculate_trend(processed_data):

    """Calculate monthly like/comment trends."""
    print("I calculate trend processed_data" , processed_data)
    trends = []
    
    for i in range(1, len(processed_data)):
        prev, curr = processed_data[i - 1], processed_data[i]
        trends.append({
            "month": curr["month"],
            "likes_change": curr["likes"] - prev["likes"],
            "comments_change": curr["comments"] - prev["comments"],
            "likes_trend": "increased" if curr["likes"] > prev["likes"] else "decreased",
            "comments_trend": "increased" if curr["comments"] > prev["comments"] else "decreased",
        })
    
    return {"data": processed_data, "trends": trends}