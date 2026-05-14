
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { CalendarIcon, ThumbsUp, MessageCircle, Repeat, Loader2 } from "lucide-react";
import { filterPosts } from "@/services/api";

interface FilteredPostsProps {
  profileData: any;
  showFilters: boolean;
}

interface PostData {
  content: string;
  date: string;
  likes: number;
  comments: number;
  reposts: number;
}

const FilteredPosts = ({ profileData, showFilters }: FilteredPostsProps) => {
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [minLikes, setMinLikes] = useState<number>(0);
  const [minComments, setMinComments] = useState<number>(0);
  const [minReposts, setMinReposts] = useState<number>(0);
  const [filteredPosts, setFilteredPosts] = useState<PostData[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  
  // Initial fetch of filtered posts
  useEffect(() => {
    fetchFilteredPosts();
  }, [profileData]);
  
  // Fetch filtered posts based on current filter settings
  const fetchFilteredPosts = async () => {
    setLoading(true);
    
    try {
      const response = await filterPosts(
        profileData,
        startDate,
        endDate,
        minLikes,
        minComments,
        minReposts
      );
      
      if (response && response.filtered_posts) {
        setFilteredPosts(response.filtered_posts);
      }
    } catch (error) {
      console.error("Error fetching filtered posts:", error);
      toast.error("Failed to filter posts. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  
  // Apply filters
  const applyFilters = (e: React.FormEvent) => {
    e.preventDefault();
    fetchFilteredPosts();
  };
  
  // Reset filters
  const resetFilters = () => {
    setStartDate("");
    setEndDate("");
    setMinLikes(0);
    setMinComments(0);
    setMinReposts(0);
    
    // Reset to default filtered posts
    fetchFilteredPosts();
  };
  
  // Format date for display
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  
  return (
    <div className="space-y-6">
      {/* Filters */}
      {showFilters && (
        <div className="bg-muted/50 rounded-xl p-4 mb-6 animate-fade-in">
          <form onSubmit={applyFilters} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="startDate" className="block text-sm font-medium mb-1">
                  Start Date
                </label>
                <div className="relative">
                  <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    id="startDate"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-md border border-border bg-white"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="endDate" className="block text-sm font-medium mb-1">
                  End Date
                </label>
                <div className="relative">
                  <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    id="endDate"
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-md border border-border bg-white"
                  />
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="minLikes" className="block text-sm font-medium mb-1">
                  Min. Likes
                </label>
                <div className="relative">
                  <ThumbsUp className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    id="minLikes"
                    type="number"
                    min="0"
                    value={minLikes}
                    onChange={(e) => setMinLikes(parseInt(e.target.value))}
                    className="w-full pl-10 pr-4 py-2 rounded-md border border-border bg-white"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="minComments" className="block text-sm font-medium mb-1">
                  Min. Comments
                </label>
                <div className="relative">
                  <MessageCircle className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    id="minComments"
                    type="number"
                    min="0"
                    value={minComments}
                    onChange={(e) => setMinComments(parseInt(e.target.value))}
                    className="w-full pl-10 pr-4 py-2 rounded-md border border-border bg-white"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="minReposts" className="block text-sm font-medium mb-1">
                  Min. Reposts
                </label>
                <div className="relative">
                  <Repeat className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    id="minReposts"
                    type="number"
                    min="0"
                    value={minReposts}
                    onChange={(e) => setMinReposts(parseInt(e.target.value))}
                    className="w-full pl-10 pr-4 py-2 rounded-md border border-border bg-white"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-elevate-500 text-white text-sm font-medium rounded-md hover:bg-elevate-600 transition-colors"
              >
                Apply Filters
              </button>
              
              <button
                type="button"
                onClick={resetFilters}
                disabled={loading}
                className="px-4 py-2 bg-muted text-foreground text-sm font-medium rounded-md hover:bg-muted/80 transition-colors"
              >
                Reset
              </button>
            </div>
          </form>
        </div>
      )}
      
      {/* Filtered Posts List */}
      {loading ? (
        <div className="text-center py-8">
          <Loader2 className="h-8 w-8 animate-spin mx-auto" />
          <p className="text-muted-foreground mt-2">Loading posts...</p>
        </div>
      ) : filteredPosts.length > 0 ? (
        <div className="space-y-4">
          {filteredPosts.map((post, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl p-4 border border-border elevation-1 hover-card animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-2 flex items-center text-xs text-muted-foreground">
                <CalendarIcon className="h-3.5 w-3.5 mr-1" />
                <span>{formatDate(post.date)}</span>
              </div>
              
              <p className="text-sm mb-3 line-clamp-3">{post.content}</p>
              
              <div className="flex space-x-4 text-xs text-muted-foreground">
                <div className="flex items-center">
                  <ThumbsUp className="h-3.5 w-3.5 mr-1" />
                  <span>{post.likes}</span>
                </div>
                
                <div className="flex items-center">
                  <MessageCircle className="h-3.5 w-3.5 mr-1" />
                  <span>{post.comments}</span>
                </div>
                
                <div className="flex items-center">
                  <Repeat className="h-3.5 w-3.5 mr-1" />
                  <span>{post.reposts}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-6 text-muted-foreground">
          <p>No posts match your filter criteria.</p>
        </div>
      )}
    </div>
  );
};

export default FilteredPosts;
