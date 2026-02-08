'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { getCurrentUserId, getUserSession } from '../../lib/auth';
import { Task } from '../../types';
import TaskList from '../../components/TaskList';
import TaskForm from '../../components/TaskForm';
import { Card } from '../../components/Card';
import FAB from '../../components/FAB';
import ConfirmationDialog from '../../components/ConfirmationDialog';
import { toast } from 'sonner';
import { Search, Filter, Calendar, Clock, CheckCircle, Circle, Plus, Grid3X3, List } from 'lucide-react';
import { useTaskManager } from '../../hooks/useTaskManager';

export default function DashboardPage() {
  const {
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
  } = useTaskManager();

  const [showTaskForm, setShowTaskForm] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'completed'>('all');
  const [sortBy, setSortBy] = useState<'created' | 'updated' | 'title'>('created');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  // Load user ID and tasks on component mount
  useEffect(() => {
    const loadUserData = async () => {
      try {
        const id = getCurrentUserId();
        if (!id) {
          toast.error('User not authenticated');
          return;
        }

        setUserId(id);
        await loadTasks(id);
      } catch (error) {
        console.error('Error loading user data:', error);
        toast.error('Failed to load user data');
      }
    };

    loadUserData();
  }, [loadTasks, setUserId]);

  const handleEditTask = (taskId: number) => {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      setEditingTask(task);
      setShowTaskForm(true);
    }
  };

  const handleDeleteClick = (taskId: number) => {
    setTaskToDelete(taskId);
    setShowDeleteDialog(true);
  };

  const handleFormSubmit = (data: any) => {
    if (editingTask) {
      updateTask(data);
      setShowTaskForm(false);
    } else {
      createTask(data);
      setShowTaskForm(false);
    }
  };

  const closeForm = () => {
    setShowTaskForm(false);
    setEditingTask(null);
  };

  // Filter and sort tasks based on criteria
  const filteredAndSortedTasks = useMemo(() => {
    let result = [...tasks];

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(task =>
        task.title.toLowerCase().includes(query) ||
        (task.description && task.description.toLowerCase().includes(query))
      );
    }

    // Apply status filter
    if (filterStatus !== 'all') {
      if (filterStatus === 'active') {
        result = result.filter(task => !task.completed);
      } else if (filterStatus === 'completed') {
        result = result.filter(task => task.completed);
      }
    }

    // Apply sorting
    result.sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
        case 'created':
          comparison = new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
          break;
        case 'updated':
          comparison = new Date(a.updated_at).getTime() - new Date(b.updated_at).getTime();
          break;
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [tasks, searchQuery, filterStatus, sortBy, sortOrder]);

  // Stats for dashboard
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const active = total - completed;

    return { total, completed, active };
  }, [tasks]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Manage your tasks efficiently</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 text-center">
            <div className="text-3xl font-bold text-indigo-600">{stats.total}</div>
            <div className="text-gray-600 mt-1">Total Tasks</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-3xl font-bold text-green-600">{stats.active}</div>
            <div className="text-gray-600 mt-1">Active</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-3xl font-bold text-purple-600">{stats.completed}</div>
            <div className="text-gray-600 mt-1">Completed</div>
          </Card>
        </div>

        {/* Controls */}
        <Card className="p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h2 className="text-xl font-semibold text-gray-800">Your Tasks</h2>

            <div className="flex flex-wrap gap-3">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 w-full md:w-64"
                />
              </div>

              {/* Filter */}
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as 'all' | 'active' | 'completed')}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="all">All Tasks</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
              </select>

              {/* Sort */}
              <select
                value={`${sortBy}-${sortOrder}`}
                onChange={(e) => {
                  const [field, order] = e.target.value.split('-');
                  setSortBy(field as 'created' | 'updated' | 'title');
                  setSortOrder(order as 'asc' | 'desc');
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="created-desc">Newest First</option>
                <option value="created-asc">Oldest First</option>
                <option value="updated-desc">Recently Updated</option>
                <option value="title-asc">Title A-Z</option>
                <option value="title-desc">Title Z-A</option>
              </select>

              {/* View Mode */}
              <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${viewMode === 'list' ? 'bg-indigo-100 text-indigo-700' : 'hover:bg-gray-100'}`}
                  title="List View"
                >
                  <List className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${viewMode === 'grid' ? 'bg-indigo-100 text-indigo-700' : 'hover:bg-gray-100'}`}
                  title="Grid View"
                >
                  <Grid3X3 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </Card>

        {/* Task List */}
        <Card className="p-6">
          <TaskList
            tasks={filteredAndSortedTasks}
            onToggleComplete={toggleComplete}
            onEdit={handleEditTask}
            onDelete={handleDeleteClick}
            loading={loading}
            viewMode={viewMode}
          />
        </Card>

        {/* Task Form Modal */}
        {showTaskForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md transform transition-all duration-300 scale-95 animate-in fade-in-90 zoom-in-90">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {editingTask ? 'Edit Task' : 'Create New Task'}
                  </h3>
                  <button
                    onClick={closeForm}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    ✕
                  </button>
                </div>
                <TaskForm
                  initialData={editingTask || undefined}
                  isEditing={!!editingTask}
                  onSubmit={handleFormSubmit}
                  onCancel={closeForm}
                />
              </div>
            </div>
          </div>
        )}

        {/* Confirmation Dialog */}
        <ConfirmationDialog
          isOpen={showDeleteDialog}
          onClose={() => setShowDeleteDialog(false)}
          onConfirm={deleteTask}
          title="Delete Task"
          message="Are you sure you want to delete this task? This action cannot be undone."
        />

        {/* Floating Action Button */}
        <FAB
          onClick={() => setShowTaskForm(true)}
          icon={<Plus className="h-6 w-6" />}
        />
      </div>
    </div>
  );
}