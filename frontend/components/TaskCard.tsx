'use client';

import { useState } from 'react';
import { Check, Square, Trash2, Edit3, Tag, Calendar, Clock } from 'lucide-react';
import { Task } from '../types';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (taskId: number) => void;
  onEdit: (taskId: number) => void;
  onDelete: (taskId: number) => void;
  viewMode?: 'list' | 'grid';
}

export default function TaskCard({
  task,
  onToggleComplete,
  onEdit,
  onDelete,
  viewMode = 'list'
}: TaskCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  if (viewMode === 'grid') {
    return (
      <div
        className={`bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-all duration-300 ease-in-out transform hover:-translate-y-1 ${
          task.completed ? 'opacity-80 bg-gray-50' : 'bg-white'
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="p-5">
          <div className="flex justify-between items-start">
            <button
              onClick={() => onToggleComplete(task.id)}
              className="mr-3 mt-1 touch-manipulation flex-shrink-0"
              aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
            >
              {task.completed ? (
                <Check className="h-5 w-5 text-green-600 bg-green-100 rounded-full p-0.5" />
              ) : (
                <Square className="h-5 w-5 text-gray-400 border border-gray-300 rounded" />
              )}
            </button>
            <div className="flex space-x-1 ml-2">
              {(isHovered || task.completed) && (
                <>
                  <button
                    onClick={() => onEdit(task.id)}
                    className="p-1.5 rounded-md text-gray-500 hover:bg-gray-100 hover:text-indigo-600 transition-colors"
                    aria-label="Edit task"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onDelete(task.id)}
                    className="p-1.5 rounded-md text-gray-500 hover:bg-gray-100 hover:text-red-600 transition-colors"
                    aria-label="Delete task"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="mt-3">
            <h3 className={`font-semibold ${
              task.completed
                ? 'text-gray-500 line-through'
                : 'text-gray-800'
            }`}>
              {task.title}
            </h3>

            {task.description && (
              <p className="mt-2 text-gray-600 text-sm line-clamp-2">
                {task.description}
              </p>
            )}

            <div className="mt-4 flex flex-wrap gap-2">
              {task.category && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  <Tag className="h-3 w-3 mr-1" />
                  {task.category}
                </span>
              )}
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                task.completed
                  ? 'bg-green-100 text-green-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {task.completed ? 'Completed' : 'Pending'}
              </span>
            </div>

            <div className="mt-4 flex items-center text-xs text-gray-500">
              <Calendar className="h-3.5 w-3.5 mr-1" />
              <span>Created: {new Date(task.created_at).toLocaleDateString()}</span>
            </div>
            {task.updated_at !== task.created_at && (
              <div className="mt-1 flex items-center text-xs text-gray-500">
                <Clock className="h-3.5 w-3.5 mr-1" />
                <span>Updated: {new Date(task.updated_at).toLocaleDateString()}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  } else {
    return (
      <li
        className={`bg-white shadow rounded-lg p-4 hover:shadow-md transition-all duration-200 ease-in-out flex items-start transform hover:scale-[1.02] ${
          task.completed ? 'opacity-80 bg-gray-50' : ''
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <button
          onClick={() => onToggleComplete(task.id)}
          className="mr-3 mt-0.5 touch-manipulation flex-shrink-0"
          aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
        >
          {task.completed ? (
            <Check className="h-5 w-5 text-green-600 bg-green-100 rounded-full p-0.5" />
          ) : (
            <Square className="h-5 w-5 text-gray-400 border border-gray-300 rounded" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium ${
            task.completed
              ? 'text-gray-500 line-through'
              : 'text-gray-900'
          }`}>
            {task.title}
          </p>
          {task.description && (
            <p className="mt-1 text-sm text-gray-600 line-clamp-2">
              {task.description}
            </p>
          )}

          <div className="mt-2 flex items-center text-xs text-gray-500">
            <Calendar className="h-3.5 w-3.5 mr-1" />
            <span>Created: {new Date(task.created_at).toLocaleDateString()}</span>
            {task.updated_at !== task.created_at && (
              <>
                <Clock className="h-3.5 w-3.5 mx-1" />
                <span>Updated: {new Date(task.updated_at).toLocaleDateString()}</span>
              </>
            )}
          </div>
        </div>

        <div className="ml-4 flex flex-col items-end">
          <div className="flex space-x-2 mb-1">
            {(isHovered || task.completed) && (
              <>
                <button
                  onClick={() => onEdit(task.id)}
                  className="inline-flex items-center p-1.5 rounded-md text-gray-500 hover:bg-gray-100 hover:text-indigo-600 transition-colors"
                  aria-label="Edit task"
                >
                  <Edit3 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onDelete(task.id)}
                  className="inline-flex items-center p-1.5 rounded-md text-gray-500 hover:bg-gray-100 hover:text-red-600 transition-colors"
                  aria-label="Delete task"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </>
            )}
          </div>
          <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
            task.completed
              ? 'bg-green-100 text-green-800'
              : 'bg-yellow-100 text-yellow-800'
          }`}>
            {task.completed ? 'Completed' : 'Pending'}
          </span>
        </div>
      </li>
    );
  }
}