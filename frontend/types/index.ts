// Task entity based on data model
export interface Task {
  id: number;
  user_id: string; // Changed from number to string to match Better Auth
  title: string; // 1-200 characters
  description?: string; // optional, max 1000 characters
  completed: boolean; // default: false
  created_at: string; // ISO 8601 date-time format
  updated_at: string; // ISO 8601 date-time format
  category?: string; // optional category field
}

// User entity based on data model
export interface User {
  id: string; // Changed from number to string to match Better Auth
  email: string; // unique, required
  name?: string; // optional, max 255 characters
  created_at: string; // ISO 8601 date-time format
  updated_at: string; // ISO 8601 date-time format
}

// API request/response types
export interface CreateTaskRequest {
  title: string; // 1-200 chars
  description?: string; // 0-1000 chars
  category?: string; // optional category
}

export interface UpdateTaskRequest {
  title?: string; // 1-200 chars if provided
  description?: string; // 0-1000 chars if provided
  category?: string; // optional category
}

export interface ToggleTaskCompleteResponse {
  completed: boolean;
}

// Authentication types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData {
  email: string;
  password: string;
  name?: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  user: User;
}