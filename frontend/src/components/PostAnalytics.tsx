import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Loader2, TrendingUp, BarChart, Filter, MessageSquare, ThumbsUp, Share2 } from "lucide-react";
import { getPostStatus, getEngagementStats } from "@/services/api";
import FilteredPosts from "./FilteredPosts";

interface PostAnalyticsProps {
  profileData: any;
}

interface Post {
  posted: string;
  text: string;
  num_comments: number;
  num_likes: number;
  num_reposts: number;
  num_interests: number;
  post_url: string;
}

const PostAnalytics = ({ profileData }: PostAnalyticsProps) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [showFilters, setShowFilters] = useState<boolean>(false);
  
  // Calculate engagement statistics from posts
  const calculateEngagementStats = (posts: Post[]) => {
    if (!posts || posts.length === 0) return null;
    
    const totalLikes = posts.reduce((sum, post) => sum + post.num_likes, 0);
    const totalComments = posts.reduce((sum, post) => sum + post.num_comments, 0);
    const totalReposts = posts.reduce((sum, post) => sum + post.num_reposts, 0);
    
    return {
      avg_likes: Math.round(totalLikes / posts.length),
      avg_comments: Math.round(totalComments / posts.length),
      avg_shares: Math.round(totalReposts / posts.length),
      total_posts: posts.length
    };
  };
  
  const engagementStats = calculateEngagementStats(profileData?.posts || []);
  
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Engagement Statistics */}
      {engagementStats && (
        <div className="glass elevation-2 rounded-2xl p-6 animate-fade-in">
          <h2 className="text-lg font-medium mb-6 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-elevate-500" />
            Engagement Statistics
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-4 elevation-1 hover-card">
              <div className="flex items-center mb-2">
                <ThumbsUp className="w-4 h-4 mr-2 text-elevate-500" />
                <p className="text-sm text-muted-foreground">Average Likes</p>
              </div>
              <p className="text-2xl font-semibold">{engagementStats.avg_likes}</p>
            </div>
            
            <div className="bg-white rounded-xl p-4 elevation-1 hover-card">
              <div className="flex items-center mb-2">
                <MessageSquare className="w-4 h-4 mr-2 text-elevate-500" />
                <p className="text-sm text-muted-foreground">Average Comments</p>
              </div>
              <p className="text-2xl font-semibold">{engagementStats.avg_comments}</p>
            </div>
            
            <div className="bg-white rounded-xl p-4 elevation-1 hover-card">
              <div className="flex items-center mb-2">
                <Share2 className="w-4 h-4 mr-2 text-elevate-500" />
                <p className="text-sm text-muted-foreground">Average Shares</p>
              </div>
              <p className="text-2xl font-semibold">{engagementStats.avg_shares}</p>
            </div>
            
            <div className="bg-white rounded-xl p-4 elevation-1 hover-card">
              <p className="text-sm text-muted-foreground mb-1">Total Posts</p>
              <p className="text-2xl font-semibold">{engagementStats.total_posts}</p>
            </div>
          </div>
        </div>
      )}
      
      {/* Recent Posts */}
      {profileData?.posts && profileData.posts.length > 0 && (
        <div className="glass elevation-2 rounded-2xl p-6 animate-fade-in">
          <h2 className="text-lg font-medium mb-6 flex items-center">
            <BarChart className="w-5 h-5 mr-2 text-elevate-500" />
            Recent Posts
          </h2>
          
          <div className="space-y-6">
            {profileData.posts.map((post: Post, index: number) => (
              <div key={index} className="bg-white rounded-xl p-6 border border-border elevation-1">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-muted-foreground">
                    Posted on {new Date(post.posted).toLocaleDateString()}
                  </p>
                  <a 
                    href={post.post_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-elevate-500 hover:text-elevate-600"
                  >
                    View on LinkedIn
                  </a>
                </div>
                
                <p className="text-sm whitespace-pre-line mb-4">{post.text}</p>
                
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <ThumbsUp className="w-4 h-4 mr-1" />
                    {post.num_likes} likes
                  </div>
                  <div className="flex items-center">
                    <MessageSquare className="w-4 h-4 mr-1" />
                    {post.num_comments} comments
                  </div>
                  <div className="flex items-center">
                    <Share2 className="w-4 h-4 mr-1" />
                    {post.num_reposts} reposts
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PostAnalytics;
