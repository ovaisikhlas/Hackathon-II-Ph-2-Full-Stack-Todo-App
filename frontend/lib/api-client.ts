// frontend/lib/api-client.ts
// API client for direct backend communication
// This file is now deprecated in favor of the api.ts and apiClient.ts files
// that properly handle authentication and mock/real API switching

// Import the main API functions from the existing api.ts file
import {
  getTasks as realGetTasks,
  createTask as realCreateTask,
  getTask as realGetTask,
  updateTask as realUpdateTask,
  deleteTask as realDeleteTask,
  toggleTaskComplete as realToggleTaskComplete,
  apiCall
} from './api';

import { Task, CreateTaskRequest, UpdateTaskRequest } from '../types';

// Define the same interface as the original apiClient for compatibility
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

interface SignInCredentials {
  email: string;
  password: string;
}

interface SignUpData {
  email: string;
  name: string;
  password: string;
}

interface SignInResponse {
  access_token: string;
  token_type: string;
}

class ApiClient {
  async signIn(credentials: SignInCredentials): Promise<ApiResponse<SignInResponse>> {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/sign-in/credentials`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        return {
          error: errorData.detail || `HTTP error! status: ${response.status}`,
        };
      }

      const data = await response.json();
      return { data };
    } catch (error) {
      console.error('Sign in API error:', error);
      return { error: error instanceof Error ? error.message : 'Network error' };
    }
  }

  async signUp(userData: SignUpData): Promise<ApiResponse<SignInResponse>> {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/sign-up`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        return {
          error: errorData.detail || `HTTP error! status: ${response.status}`,
        };
      }

      const data = await response.json();
      return { data };
    } catch (error) {
      console.error('Sign up API error:', error);
      return { error: error instanceof Error ? error.message : 'Network error' };
    }
  }

  async signOut(): Promise<ApiResponse<void>> {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/sign-out`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        return {
          error: errorData.detail || `HTTP error! status: ${response.status}`,
        };
      }

      return { data: undefined };
    } catch (error) {
      console.error('Sign out API error:', error);
      return { error: error instanceof Error ? error.message : 'Network error' };
    }
  }

  // Task-related methods that delegate to the main API functions
  async getTasks(userId: string): Promise<ApiResponse<Task[]>> {
    try {
      const data = await realGetTasks(userId);
      return { data };
    } catch (error) {
      console.error('Get tasks API error:', error);
      return { error: error instanceof Error ? error.message : 'Network error' };
    }
  }

  async createTask(userId: string, taskData: CreateTaskRequest): Promise<ApiResponse<Task>> {
    try {
      const data = await realCreateTask(userId, taskData);
      return { data };
    } catch (error) {
      console.error('Create task API error:', error);
      return { error: error instanceof Error ? error.message : 'Network error' };
    }
  }

  async getTask(userId: string, taskId: number): Promise<ApiResponse<Task>> {
    try {
      const data = await realGetTask(userId, taskId);
      return { data };
    } catch (error) {
      console.error('Get task API error:', error);
      return { error: error instanceof Error ? error.message : 'Network error' };
    }
  }

  async updateTask(userId: string, taskId: number, taskData: UpdateTaskRequest): Promise<ApiResponse<Task>> {
    try {
      const data = await realUpdateTask(userId, taskId, taskData);
      return { data };
    } catch (error) {
      console.error('Update task API error:', error);
      return { error: error instanceof Error ? error.message : 'Network error' };
    }
  }

  async deleteTask(userId: string, taskId: number): Promise<ApiResponse<void>> {
    try {
      await realDeleteTask(userId, taskId);
      return { data: undefined };
    } catch (error) {
      console.error('Delete task API error:', error);
      return { error: error instanceof Error ? error.message : 'Network error' };
    }
  }

  async toggleTaskComplete(userId: string, taskId: number): Promise<ApiResponse<Task>> {
    try {
      const data = await realToggleTaskComplete(userId, taskId);
      return { data };
    } catch (error) {
      console.error('Toggle task completion API error:', error);
      return { error: error instanceof Error ? error.message : 'Network error' };
    }
  }
}

export const apiClient = new ApiClient();