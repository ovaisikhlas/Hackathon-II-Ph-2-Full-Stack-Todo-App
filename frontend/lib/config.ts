// Configuration for the application
// Determines whether to use mock API or real API

// Check if we're in development and if BACKEND_AVAILABLE is set to false
const BACKEND_AVAILABLE = process.env.NEXT_PUBLIC_BACKEND_AVAILABLE 
  ? process.env.NEXT_PUBLIC_BACKEND_AVAILABLE === 'true' 
  : true;

// Use mock API when backend is explicitly set as unavailable or when in development without backend
const USE_MOCK_API = !BACKEND_AVAILABLE || 
  (process.env.NODE_ENV === 'development' && !process.env.NEXT_PUBLIC_API_BASE_URL);

export const AppConfig = {
  useMockApi: USE_MOCK_API,
  backendAvailable: BACKEND_AVAILABLE,
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000',
};

// Function to check if we should use mock API
export function shouldUseMockApi(): boolean {
  return AppConfig.useMockApi;
}