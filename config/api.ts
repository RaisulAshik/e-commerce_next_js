// API configuration
export const apiConfig = {
  baseURL: process.env.NEXT_PUBLIC_API_URL || "https://api.example.com",
  timeout: Number(process.env.NEXT_PUBLIC_API_TIMEOUT) || 10000,
  
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  
  retry: {
    retries: 3,
    retryDelay: 1000,
  },
};

export default apiConfig;