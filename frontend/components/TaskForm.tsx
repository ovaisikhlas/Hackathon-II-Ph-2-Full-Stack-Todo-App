'use client';

import React, { useState } from 'react';
import { Button, Input, Textarea } from './BaseComponents';
import { CreateTaskRequest, UpdateTaskRequest } from '../types';
import { Tag } from 'lucide-react';

interface TaskFormProps {
  initialData?: CreateTaskRequest & { category?: string };
  isEditing?: boolean;
  isLoading?: boolean;
  onSubmit: (data: CreateTaskRequest & { category?: string }) => void;
  onCancel?: () => void;
}

export default function TaskForm({
  initialData = { title: '', description: '', category: '' },
  isEditing = false,
  isLoading = false,
  onSubmit,
  onCancel,
}: TaskFormProps) {
  const [formData, setFormData] = useState({
    title: initialData.title || '',
    description: initialData.description || '',
    category: initialData.category || '',
  });
  const [titleError, setTitleError] = useState('');
  const [charCount, setCharCount] = useState(initialData.description?.length || 0);
  const [categorySuggestions] = useState([
    'Work', 'Personal', 'Shopping', 'Health', 'Finance', 'Learning', 'Home', 'Travel'
  ]);

  const validateForm = () => {
    let isValid = true;

    // Validate title (1-200 characters)
    if (!formData.title.trim()) {
      setTitleError('Title is required');
      isValid = false;
    } else if (formData.title.length < 1 || formData.title.length > 200) {
      setTitleError('Title must be between 1 and 200 characters');
      isValid = false;
    } else {
      setTitleError('');
    }

    return isValid;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Update character count for description
    if (name === 'description') {
      setCharCount(value.length);
    }

    // Clear title error when user starts typing
    if (name === 'title' && titleError) {
      setTitleError('');
    }
  };

  const handleCategorySelect = (category: string) => {
    setFormData(prev => ({ ...prev, category }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="relative">
        <Input
          label="Title *"
          id="title"
          name="title"
          type="text"
          required
          value={formData.title}
          onChange={handleChange}
          error={titleError}
          placeholder="What needs to be done?"
          className="w-full"
        />
      </div>

      <div className="relative">
        <Textarea
          label="Description"
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Add details..."
          className="w-full"
        />
        <div className="text-right text-xs text-gray-500 mt-1">
          {charCount}/1000
        </div>
      </div>

      <div className="relative">
        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
          Category
        </label>
        <div className="relative">
          <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="Add a category (e.g., Work, Personal)"
            className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        {/* Category suggestions */}
        {categorySuggestions.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {categorySuggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => handleCategorySelect(suggestion)}
                className={`px-3 py-1 text-xs rounded-full ${
                  formData.category === suggestion
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex justify-end space-x-3 pt-2">
        {onCancel && (
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={isLoading}
          >
            Cancel
          </Button>
        )}
        <Button
          type="submit"
          variant="primary"
          isLoading={isLoading}
          disabled={isLoading}
        >
          {isEditing ? 'Update Task' : 'Add Task'}
        </Button>
      </div>
    </form>
  );
}