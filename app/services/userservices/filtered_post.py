from datetime import datetime
from typing import Dict,Any




async def filter_posts(input_data: Dict[str, Any],start_date=None, end_date=None,
                        min_likes=0, min_comments=0, min_reposts=0):

    data = input_data["data"]
    posts = data['posts']
    
    filtered_posts = []
    
    for post in posts:
        post_date = datetime.strptime(post["posted"], "%Y-%m-%d %H:%M:%S")
        
        # Apply date range filter
        if start_date and post_date < start_date:
            continue
        if end_date and post_date > end_date:
            continue
        
        # Apply engagement filters
        if post["num_likes"] < min_likes or post["num_comments"] < min_comments or post["num_reposts"] < min_reposts:
            continue

        filtered_posts.append(post)

    return filtered_posts