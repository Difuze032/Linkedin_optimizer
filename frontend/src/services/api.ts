import { toast } from "sonner";

// Base URL for API requests
const API_BASE_URL = "http://127.0.0.1:8001"; // Change this to your backend URL

// Common headers for all requests
const headers = {
  "Content-Type": "application/json"
};

// Helper function to handle API errors
const handleError = (error: any, customMessage?: string) => {
  console.error("API Error:", error);
  const errorMessage = customMessage || "Something went wrong. Please try again.";
  toast.error(errorMessage);
  throw error;
};

// Fetch LinkedIn profile data
export const fetchLinkedInProfile = async (linkedinUrl: string) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/fetch-profile`, {
      method: "POST",
      headers,
      body: JSON.stringify({ linkedin_url: linkedinUrl })
    });
    
    if (!response.ok) throw new Error(`Error ${response.status}: ${response.statusText}`);
    
    const data = await response.json();
    return data;
  } catch (error) {
    return handleError(error, "Failed to fetch LinkedIn profile. Please check the URL and try again.");
  }
};

// Analyze LinkedIn profile
export const analyzeProfile = async (profileData: any) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/analyze-profile`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        status: "success",
        data: profileData
      })
    });
    
    if (!response.ok) throw new Error(`Error ${response.status}: ${response.statusText}`);
    
    const data = await response.json();
    return data;
  } catch (error) {
    return handleError(error, "Failed to analyze profile. Please try again.");
  }
};

// Get post analysis
export const getPostAnalysis = async (profileData: any) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/post_analysis`, {
      method: "POST",
      headers,
      body: JSON.stringify(profileData)
    });
    
    if (!response.ok) throw new Error(`Error ${response.status}: ${response.statusText}`);
    
    const data = await response.json();
    return data;
  } catch (error) {
    return handleError(error, "Failed to analyze posts. Please try again.");
  }
};

// Generate section recommendations
export const generateSectionRecommendation = async (sectionName: string, currentContent: string) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/generate-recommendation`, {
      method: "POST",
      headers,
      body: JSON.stringify({ section_name: sectionName, current_content: currentContent })
    });
    
    if (!response.ok) throw new Error(`Error ${response.status}: ${response.statusText}`);
    
    const data = await response.json();
    return data;
  } catch (error) {
    return handleError(error, `Failed to generate recommendation for ${sectionName}. Please try again.`);
  }
};

// Get post status
export const getPostStatus = async (profileData: any) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/user_post_status`, {
      method: "POST",
      headers,
      body: JSON.stringify(profileData)
    });
    
    if (!response.ok) throw new Error(`Error ${response.status}: ${response.statusText}`);
    
    const data = await response.json();
    return data;
  } catch (error) {
    return handleError(error, "Failed to analyze post status. Please try again.");
  }
};

// Filter posts with parameters
export const filterPosts = async (
  profileData: any, 
  startDate?: string, 
  endDate?: string, 
  minLikes: number = 0, 
  minComments: number = 0, 
  minReposts: number = 0
) => {
  try {
    let url = `${API_BASE_URL}/api/filter-posts/?min_likes=${minLikes}&min_comments=${minComments}&min_reposts=${minReposts}`;
    
    if (startDate) url += `&start_date=${startDate}`;
    if (endDate) url += `&end_date=${endDate}`;
    
    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(profileData)
    });
    
    if (!response.ok) throw new Error(`Error ${response.status}: ${response.statusText}`);
    
    const data = await response.json();
    return data;
  } catch (error) {
    return handleError(error, "Failed to filter posts. Please try again.");
  }
};

// Get engagement statistics
export const getEngagementStats = async (profileData: any) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/user_avg_likes`, {
      method: "POST",
      headers,
      body: JSON.stringify(profileData)
    });
    
    if (!response.ok) throw new Error(`Error ${response.status}: ${response.statusText}`);
    
    const data = await response.json();
    return data;
  } catch (error) {
    return handleError(error, "Failed to get engagement statistics. Please try again.");
  }
};

// Register user
export const registerUser = async (userData: {
  username: string;
  email: string;
  linkedin_url: string;
  password: string;
}) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/register`, {
      method: "POST",
      headers,
      body: JSON.stringify(userData),
    });
    if (!response.ok) throw new Error(`Error ${response.status}: ${response.statusText}`);
    const data = await response.json();
    return data;
  } catch (error) {
    return handleError(error, "Registration failed. Please try again.");
  }
};

// Verify OTP
export const verifyOtp = async (otpData: { email: string; otp: string }) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/verify-otp`, {
      method: "POST",
      headers,
      body: JSON.stringify(otpData),
    });
    if (!response.ok) throw new Error(`Error ${response.status}: ${response.statusText}`);
    const data = await response.json();
    return data;
  } catch (error) {
    return handleError(error, "OTP verification failed. Please try again.");
  }
};
