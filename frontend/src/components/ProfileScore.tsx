import { useState, useEffect } from "react";
import { Trophy, Star, Activity, Award, TrendingUp, MessageSquare, Users } from "lucide-react";
import ProgressBar from "./ui/ProgressBar";

interface ProfileScoreProps {
  analysisResults: any;
  profileData: any;
}

const ProfileScore = ({ analysisResults, profileData }: ProfileScoreProps) => {
  const [totalScore, setTotalScore] = useState(0);
  
  // Calculate the total score from the overall_score
  useEffect(() => {
    if (analysisResults && analysisResults.overall_score) {
      // Convert "6.5/10" to 65
      const scoreStr = analysisResults.overall_score;
      if (scoreStr === "Unable to calculate") {
        setTotalScore(0);
      } else {
        const score = parseFloat(scoreStr.split('/')[0]) * 10;
        setTotalScore(Math.round(score));
      }
    }
  }, [analysisResults]);
  
  // Get section scores from analysis results
  const sections = [
    {
      name: "Headline",
      score: getScoreFromText(analysisResults?.headline || "No data provided"),
      icon: <Star className="w-5 h-5 text-yellow-500" />,
      text: analysisResults?.headline || "No data provided"
    },
    {
      name: "About",
      score: getScoreFromText(analysisResults?.about || "No data provided"),
      icon: <Award className="w-5 h-5 text-blue-500" />,
      text: analysisResults?.about || "No data provided"
    },
    {
      name: "Followers",
      score: getScoreFromText(analysisResults?.follower_count || "No data provided"),
      icon: <Users className="w-5 h-5 text-green-500" />,
      text: analysisResults?.follower_count || "No data provided"
    },
    {
      name: "Posts",
      score: getScoreFromText(analysisResults?.posts || "No data provided"),
      icon: <MessageSquare className="w-5 h-5 text-purple-500" />,
      text: analysisResults?.posts || "No data provided"
    }
  ];
  
  // Helper function to extract score from text
  function getScoreFromText(text: string): number {
    if (text === "No data provided") return 0;
    const scoreMatch = text.match(/Score: (\d+)/);
    if (scoreMatch) {
      return parseInt(scoreMatch[1]) * 10;
    }
    return 0;
  }
  
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Overall Score */}
      <div className="glass elevation-2 rounded-2xl p-6 text-center">
        <div className="mb-2">
          <span className="inline-block px-3 py-1 bg-elevate-50 text-elevate-700 rounded-full text-xs font-medium">
            Overall Profile Score
          </span>
        </div>
        <div className="flex items-center justify-center mb-4">
          <div className="relative w-28 h-28 flex items-center justify-center">
            <svg className="w-full h-full" viewBox="0 0 36 36">
              <path
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke={getScoreColor(totalScore)}
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={`${totalScore}, 100`}
                className="animate-[dash_1.5s_ease-in-out_forwards]"
                style={{
                  strokeDasharray: `${totalScore}, 100`,
                  animation: "dash 1.5s ease-in-out forwards"
                }}
              />
              <text
                x="18"
                y="20.35"
                textAnchor="middle"
                fontSize="8"
                fill="currentColor"
                className="font-bold"
              >
                {totalScore}%
              </text>
            </svg>
          </div>
        </div>
        <h3 className="text-lg font-medium">{getScoreLabel(totalScore)}</h3>
        <p className="text-sm text-muted-foreground mt-1">
          {getScoreMessage(totalScore)}
        </p>
      </div>
      
      {/* Section Scores */}
      <div className="glass elevation-2 rounded-2xl p-6">
        <h3 className="text-lg font-medium mb-6">Section Analysis</h3>
        <div className="grid gap-6">
          {sections.map((section) => (
            <div key={section.name} className="hover-card elevation-1 bg-white rounded-xl p-5 animate-fade-in">
              <div className="flex items-center mb-4">
                <div className="mr-3 p-2 rounded-md bg-muted/50">
                  {section.icon}
                </div>
                <div>
                  <h4 className="font-medium text-sm">{section.name}</h4>
                  <p className="text-xs text-muted-foreground">
                    {section.score < 50 ? "Needs improvement" : 
                     section.score < 80 ? "Good" : "Excellent"}
                  </p>
                </div>
              </div>
              <ProgressBar 
                value={section.score} 
                barClassName={getProgressColor(section.score)}
                animated={true}
              />
              <p className="mt-3 text-sm text-muted-foreground">
                {section.text}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Top Hashtags */}
      {analysisResults?.top_4_hashtags && (
        <div className="glass elevation-2 rounded-2xl p-6">
          <h3 className="text-lg font-medium mb-4">Recommended Hashtags</h3>
          <div className="flex flex-wrap gap-2">
            {analysisResults.top_4_hashtags.map((hashtag: string, index: number) => (
              <span 
                key={index}
                className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-elevate-50 text-elevate-700 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                #{hashtag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Helper functions for score styling
function getScoreColor(score: number): string {
  if (score < 50) return "#EF4444"; // Red
  if (score < 70) return "#F59E0B"; // Amber
  if (score < 90) return "#10B981"; // Green
  return "#8B5CF6"; // Purple
}

function getProgressColor(score: number): string {
  if (score < 50) return "bg-red-500";
  if (score < 70) return "bg-yellow-500";
  if (score < 90) return "bg-green-500";
  return "bg-purple-500";
}

function getScoreLabel(score: number): string {
  if (score < 50) return "Needs Improvement";
  if (score < 70) return "Good";
  if (score < 90) return "Very Good";
  return "Excellent";
}

function getScoreMessage(score: number): string {
  if (score < 50) return "Your profile needs significant improvements to stand out.";
  if (score < 70) return "Your profile is on the right track, but could use some enhancements.";
  if (score < 90) return "Your profile is strong. A few tweaks will make it excellent.";
  return "Your profile is outstanding and positioned for maximum visibility.";
}

export default ProfileScore;
