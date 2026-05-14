
import { useState } from "react";
import { toast } from "sonner";
import { Loader2, Copy, CheckCheck, RefreshCw } from "lucide-react";
import { generateSectionRecommendation } from "@/services/api";

interface SectionRecommendationProps {
  profileData: any;
}

const SectionRecommendation = ({ profileData }: SectionRecommendationProps) => {
  const [selectedSection, setSelectedSection] = useState<string>("");
  const [recommendation, setRecommendation] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  
  // List of sections that can be improved
  const sections = [
    { id: "headline", label: "Headline", content: profileData.headline || "" },
    { id: "about", label: "About", content: profileData.about || "" },
    { id: "experience", label: "Experience", content: JSON.stringify(profileData.experience || []) },
    { id: "education", label: "Education", content: JSON.stringify(profileData.education || []) },
    { id: "skills", label: "Skills", content: JSON.stringify(profileData.skills || []) },
  ];
  
  // Get recommendations for the selected section
  const getRecommendation = async () => {
    if (!selectedSection) {
      toast.error("Please select a section to improve.");
      return;
    }
    
    const section = sections.find(s => s.id === selectedSection);
    if (!section) return;
    
    setLoading(true);
    setCopied(false);
    
    try {
      const response = await generateSectionRecommendation(section.label, section.content);
      
      if (response.status === "success") {
        setRecommendation(response.data);
        toast.success(`Generated recommendations for ${section.label}`);
      } else {
        toast.error("Failed to generate recommendations. Please try again.");
      }
    } catch (error) {
      console.error("Error generating recommendations:", error);
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  
  // Copy recommendation to clipboard
  const copyToClipboard = () => {
    navigator.clipboard.writeText(recommendation)
      .then(() => {
        setCopied(true);
        toast.success("Copied to clipboard!");
        setTimeout(() => setCopied(false), 3000);
      })
      .catch(() => {
        toast.error("Failed to copy. Please try again.");
      });
  };
  
  return (
    <div className="max-w-4xl mx-auto">
      <div className="glass elevation-2 rounded-2xl p-6">
        <h2 className="text-lg font-medium mb-6">Section Improvement Recommendations</h2>
        
        {/* Section selector */}
        <div className="mb-6">
          <label htmlFor="section-select" className="block text-sm font-medium mb-2">
            Select a section to improve
          </label>
          <select
            id="section-select"
            value={selectedSection}
            onChange={(e) => setSelectedSection(e.target.value)}
            className="w-full p-3 rounded-lg border border-border bg-white focus:ring-2 focus:ring-elevate-300 transition-all"
            disabled={loading}
          >
            <option value="">Select a section...</option>
            {sections.map((section) => (
              <option key={section.id} value={section.id}>
                {section.label}
              </option>
            ))}
          </select>
        </div>
        
        {/* Generate button */}
        <button
          onClick={getRecommendation}
          disabled={!selectedSection || loading}
          className="mb-6 w-full py-3 px-4 bg-elevate-500 text-white font-medium rounded-lg hover:bg-elevate-600 transition-colors flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <RefreshCw className="mr-2 h-4 w-4" />
              Generate Recommendations
            </>
          )}
        </button>
        
        {/* Recommendation result */}
        {recommendation && (
          <div className="animate-fade-in">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-medium">
                Recommendations for {sections.find(s => s.id === selectedSection)?.label}
              </h3>
              <button
                onClick={copyToClipboard}
                className="flex items-center text-xs p-1.5 rounded-md hover:bg-muted transition-colors"
                aria-label="Copy to clipboard"
              >
                {copied ? (
                  <CheckCheck className="h-4 w-4 text-green-500 mr-1" />
                ) : (
                  <Copy className="h-4 w-4 mr-1" />
                )}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <div className="bg-white border border-border rounded-lg p-4 text-sm whitespace-pre-line">
              {recommendation}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SectionRecommendation;
