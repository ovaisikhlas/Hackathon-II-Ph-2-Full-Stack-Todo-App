// API client that uses configuration to determine whether to use real or mock API
import {
  getTasks as realGetTasks,
  createTask as realCreateTask,
  getTask as realGetTask,
  updateTask as realUpdateTask,
  deleteTask as realDeleteTask,
  toggleTaskComplete as realToggleTaskComplete
} from './api';

import {
  getTasks as mockGetTasks,
  createTask as mockCreateTask,
  getTask as mockGetTask,
  updateTask as mockUpdateTask,
  deleteTask as mockDeleteTask,
  toggleTaskComplete as mockToggleTaskComplete
} from './mockApi';

import { Task, CreateTaskRequest, UpdateTaskRequest } from '../types';
import { shouldUseMockApi } from './config';

// API client that uses configuration to determine which implementation to use
export const apiClient = {
  async getTasks(userId: string): Promise<Task[]> {
    // Use mock API if configured to do so, otherwise try real API with fallback
    if (shouldUseMockApi()) {
      return await mockGetTasks(userId);
    }

    try {
      return await realGetTasks(userId);
    } catch (error) {
      console.error('Real API getTasks failed, using mock:', error);
      return await mockGetTasks(userId);
    }
  },

  async createTask(userId: string, taskData: CreateTaskRequest): Promise<Task> {
    // Use mock API if configured to do so, otherwise try real API with fallback
    if (shouldUseMockApi()) {
      return await mockCreateTask(userId, taskData);
    }

    try {
      return await realCreateTask(userId, taskData);
    } catch (error) {
      console.error('Real API createTask failed, using mock:', error);
      return await mockCreateTask(userId, taskData);
    }
  },

  async getTask(userId: string, taskId: number): Promise<Task> {
    // Use mock API if configured to do so, otherwise try real API with fallback
    if (shouldUseMockApi()) {
      return await mockGetTask(userId, taskId);
    }

    try {
      return await realGetTask(userId, taskId);
    } catch (error) {
      console.error('Real API getTask failed, using mock:', error);
      return await mockGetTask(userId, taskId);
    }
  },

  async updateTask(userId: string, taskId: number, taskData: UpdateTaskRequest): Promise<Task> {
    // Use mock API if configured to do so, otherwise try real API with fallback
    if (shouldUseMockApi()) {
      return await mockUpdateTask(userId, taskId, taskData);
    }

    try {
      return await realUpdateTask(userId, taskId, taskData);
    } catch (error) {
      console.error('Real API updateTask failed, using mock:', error);
      return await mockUpdateTask(userId, taskId, taskData);
    }
  },

  async deleteTask(userId: string, taskId: number): Promise<void> {
    // Use mock API if configured to do so, otherwise try real API with fallback
    if (shouldUseMockApi()) {
      await mockDeleteTask(userId, taskId);
      return;
    }

    try {
      await realDeleteTask(userId, taskId);
    } catch (error) {
      console.error('Real API deleteTask failed, using mock:', error);
      await mockDeleteTask(userId, taskId);
    }
  },

  async toggleTaskComplete(userId: string, taskId: number): Promise<Task> {
    // Use mock API if configured to do so, otherwise try real API with fallback
    if (shouldUseMockApi()) {
      return await mockToggleTaskComplete(userId, taskId);
    }

    try {
      return await realToggleTaskComplete(userId, taskId);
    } catch (error) {
      console.error('Real API toggleTaskComplete failed, using mock:', error);
      return await mockToggleTaskComplete(userId, taskId);
    }
  }
};