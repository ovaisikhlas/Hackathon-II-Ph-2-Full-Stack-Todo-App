// Mock API implementation for development when backend is not running
import { Task, CreateTaskRequest, UpdateTaskRequest } from '../types';

// In-memory storage for mock data
let mockTasks: Task[] = [];
let nextId = 1;

// Initialize with some sample tasks
const initializeMockTasks = () => {
  if (mockTasks.length === 0) {
    mockTasks = [
      {
        id: nextId++,
        user_id: 'mock-user-id',
        title: 'Sample Task',
        description: 'This is a sample task for demonstration purposes.',
        completed: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: nextId++,
        user_id: 'mock-user-id',
        title: 'Another Sample Task',
        description: 'This is another sample task.',
        completed: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];
  }
};

initializeMockTasks();

// Mock API functions
export async function getTasks(userId: string): Promise<Task[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  // Filter tasks by user ID (using mock user ID)
  return mockTasks.filter(task => task.user_id === userId || userId === 'mock-user-id');
}

export async function createTask(userId: string, taskData: CreateTaskRequest): Promise<Task> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const newTask: Task = {
    id: nextId++,
    user_id: userId,
    title: taskData.title,
    description: taskData.description || '',
    completed: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  
  mockTasks.push(newTask);
  return newTask;
}

export async function getTask(userId: string, taskId: number): Promise<Task> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const task = mockTasks.find(t => t.id === taskId && (t.user_id === userId || userId === 'mock-user-id'));
  if (!task) {
    throw new Error('Task not found');
  }
  return task;
}

export async function updateTask(userId: string, taskId: number, taskData: UpdateTaskRequest): Promise<Task> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const taskIndex = mockTasks.findIndex(t => t.id === taskId && (t.user_id === userId || userId === 'mock-user-id'));
  if (taskIndex === -1) {
    throw new Error('Task not found');
  }
  
  const updatedTask = {
    ...mockTasks[taskIndex],
    ...taskData,
    id: taskId,
    updated_at: new Date().toISOString()
  };
  
  mockTasks[taskIndex] = updatedTask;
  return updatedTask;
}

export async function deleteTask(userId: string, taskId: number): Promise<void> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const taskIndex = mockTasks.findIndex(t => t.id === taskId && (t.user_id === userId || userId === 'mock-user-id'));
  if (taskIndex === -1) {
    throw new Error('Task not found');
  }
  
  mockTasks.splice(taskIndex, 1);
}

export async function toggleTaskComplete(userId: string, taskId: number): Promise<Task> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const taskIndex = mockTasks.findIndex(t => t.id === taskId && (t.user_id === userId || userId === 'mock-user-id'));
  if (taskIndex === -1) {
    throw new Error('Task not found');
  }
  
  const task = mockTasks[taskIndex];
  const updatedTask = {
    ...task,
    completed: !task.completed,
    updated_at: new Date().toISOString()
  };
  
  mockTasks[taskIndex] = updatedTask;
  return updatedTask;
}