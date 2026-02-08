import React from 'react';
import { PlusCircle } from 'lucide-react';
import { Button } from './BaseComponents';

interface EmptyStateProps {
  title?: string;
  description?: string;
  buttonText?: string;
  onButtonClick?: () => void;
  icon?: React.ReactNode;
  showButton?: boolean;
}

export default function EmptyState({
  title = 'No tasks yet',
  description = 'Get started by creating your first task. Click the button below to add a new task.',
  buttonText = 'Add your first task',
  onButtonClick,
  icon,
  showButton = true,
}: EmptyStateProps) {
  return (
    <div className="text-center py-12">
      <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-indigo-100">
        {icon || (
          <PlusCircle className="h-12 w-12 text-indigo-600" aria-hidden="true" />
        )}
      </div>
      <h3 className="mt-2 text-lg font-medium text-gray-900">{title}</h3>
      <p className="mt-1 text-sm text-gray-500 max-w-md mx-auto">
        {description}
      </p>
      {showButton && (
        <div className="mt-6">
          <Button
            onClick={onButtonClick}
            variant="primary"
            size="md"
          >
            <PlusCircle className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
            {buttonText}
          </Button>
        </div>
      )}
    </div>
  );
}