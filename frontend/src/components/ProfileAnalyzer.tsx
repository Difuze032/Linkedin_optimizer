import { useState } from "react";
import { toast } from "sonner";
import { Search, Loader2, Linkedin } from "lucide-react";
import { fetchLinkedInProfile, analyzeProfile } from "@/services/api";
import ProfileScore from "./ProfileScore";
import SectionRecommendation from "./SectionRecommendation";
import PostAnalytics from "./PostAnalytics";

const ProfileAnalyzer = () => {
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [profileData, setProfileData] = useState<any>(null);
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [activeView, setActiveView] = useState<"score" | "recommendation" | "posts">("score");
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!linkedinUrl || !linkedinUrl.includes("linkedin.com")) {
      toast.error("Please enter a valid LinkedIn URL");
      return;
    }
    
    setLoading(true);
    setProfileData(null);
    setAnalysisResults(null);
    
    try {
      // Fetch profile data
      const profileResponse = await fetchLinkedInProfile(linkedinUrl);
      
      if (profileResponse.status === "success") {
        setProfileData(profileResponse.data);
        
        // Analyze profile
        const analysisResponse = await analyzeProfile(profileResponse.data);
        
        if (analysisResponse.status === "success") {
          setAnalysisResults(analysisResponse.data);
          if (analysisResponse.data.overall_score === "Unable to calculate") {
            toast.warning("Profile analysis completed, but some data could not be analyzed.");
          } else {
            toast.success("Profile analyzed successfully!");
          }
        } else {
          toast.error("Failed to analyze profile. Please try again.");
        }
      } else {
        toast.error("Failed to fetch profile data. Please check the URL and try again.");
      }
    } catch (error) {
      console.error("Error analyzing profile:", error);
      toast.error("Failed to analyze profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="w-full max-w-5xl mx-auto mb-20">
      {/* URL Input Form */}
      <div className="w-full mb-10">
        <div className="glass elevation-2 rounded-2xl p-8 max-w-3xl mx-auto">
          <div className="mb-6 text-center">
            <h2 className="text-xl font-semibold mb-1">LinkedIn Profile Analyzer</h2>
            <p className="text-muted-foreground text-sm">
              Enter a LinkedIn profile URL to analyze and improve it
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="url"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                placeholder="https://www.linkedin.com/in/username"
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-white focus:ring-elevate-300 transition-all"
                disabled={loading}
              />
            </div>
            
            <button
              type="submit"
              disabled={loading || !linkedinUrl}
              className="w-full py-3 px-4 bg-elevate-500 text-white font-medium rounded-lg hover:bg-elevate-600 transition-colors flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Search className="mr-2 h-4 w-4" />
                  Analyze Profile
                </>
              )}
            </button>
          </form>
        </div>
      </div>
      
      {/* Results Section */}
      {(profileData || analysisResults) && !loading && (
        <div className="animate-fade-in">
          {/* Tab Navigation */}
          <div className="mb-6 flex justify-center">
            <div className="inline-flex bg-muted rounded-lg p-1">
              <button
                onClick={() => setActiveView("score")}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                  activeView === "score"
                    ? "bg-white elevation-1 text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Profile Score
              </button>
              <button
                onClick={() => setActiveView("recommendation")}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                  activeView === "recommendation"
                    ? "bg-white elevation-1 text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Recommendations
              </button>
              <button
                onClick={() => setActiveView("posts")}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                  activeView === "posts"
                    ? "bg-white elevation-1 text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Post Analytics
              </button>
            </div>
          </div>
          
          {/* Content based on active view */}
          <div className="animate-fade-in">
            {activeView === "score" && analysisResults && (
              <ProfileScore analysisResults={analysisResults} profileData={profileData} />
            )}
            
            {activeView === "recommendation" && profileData && (
              <SectionRecommendation profileData={profileData} />
            )}
            
            {activeView === "posts" && profileData && (
              <PostAnalytics profileData={profileData} />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileAnalyzer;
