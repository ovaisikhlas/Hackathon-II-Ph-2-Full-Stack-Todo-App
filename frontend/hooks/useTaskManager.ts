import { useState, useCallback, useEffect } from 'react';
import { Task } from '../types';
import { apiClient } from '../lib/apiClient';
import { toast } from 'sonner';

interface UseTaskManagerReturn {
  tasks: Task[];
  loading: boolean;
  userId: string;
  loadTasks: (userId: string) => Promise<void>;
  createTask: (taskData: any) => Promise<void>;
  updateTask: (taskData: any) => Promise<void>;
  deleteTask: () => Promise<void>;
  toggleComplete: (taskId: number) => Promise<void>;
  setEditingTask: (task: Task | null) => void;
  editingTask: Task | null;
  taskToDelete: number | null;
  setTaskToDelete: (taskId: number | null) => void;
}

export const useTaskManager = (): UseTaskManagerReturn => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string>('');
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<number | null>(null);

  const loadTasks = useCallback(async (userId: string) => {
    try {
      setLoading(true);
      const userTasks = await apiClient.getTasks(userId);
      setTasks(userTasks);
    } catch (error) {
      console.error('Error loading tasks:', error);
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  const createTask = useCallback(async (taskData: any) => {
    if (!userId) {
      toast.error('User not authenticated');
      return;
    }

    try {
      const newTask = await apiClient.createTask(userId, taskData);
      setTasks(prev => [newTask, ...prev]);
      toast.success('Task created successfully');
    } catch (error) {
      console.error('Error creating task:', error);
      toast.error('Failed to create task');
    }
  }, [userId]);

  const updateTask = useCallback(async (taskData: any) => {
    if (!userId || !editingTask) {
      toast.error('Invalid operation');
      return;
    }

    try {
      const updatedTask = await apiClient.updateTask(userId, editingTask.id, taskData);
      setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
      setEditingTask(null);
      toast.success('Task updated successfully');
    } catch (error) {
      console.error('Error updating task:', error);
      toast.error('Failed to update task');
    }
  }, [userId, editingTask]);

  const deleteTask = useCallback(async () => {
    if (!userId || taskToDelete === null) {
      toast.error('Invalid operation');
      return;
    }

    try {
      await apiClient.deleteTask(userId, taskToDelete);
      setTasks(prev => prev.filter(t => t.id !== taskToDelete));
      toast.success('Task deleted successfully');
    } catch (error) {
      console.error('Error deleting task:', error);
      toast.error('Failed to delete task');
    } finally {
      setTaskToDelete(null);
    }
  }, [userId, taskToDelete]);

  const toggleComplete = useCallback(async (taskId: number) => {
    if (!userId) {
      toast.error('User not authenticated');
      return;
    }

    try {
      const updatedTask = await apiClient.toggleTaskComplete(userId, taskId);
      setTasks(prev => prev.map(t => t.id === taskId ? updatedTask : t));
      toast.success(updatedTask.completed ? 'Task marked as complete' : 'Task marked as incomplete');
    } catch (error) {
      console.error('Error toggling task completion:', error);
      toast.error('Failed to update task status');
    }
  }, [userId]);

  return {
    tasks,
    loading,
    userId,
    setUserId,
    loadTasks,
    createTask,
    updateTask,
    deleteTask,
    toggleComplete,
    setEditingTask,
    editingTask,
    taskToDelete,
    setTaskToDelete
  };
};