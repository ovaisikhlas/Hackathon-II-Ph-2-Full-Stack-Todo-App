import React from 'react';
import { Plus } from 'lucide-react';
import { Button } from './BaseComponents';

interface FABProps {
  onClick: () => void;
  className?: string;
  ariaLabel?: string;
  tooltip?: string;
}

export default function FAB({
  onClick,
  className = '',
  ariaLabel = 'Add new task',
  tooltip
}: FABProps) {
  return (
    <div className={`fixed bottom-6 right-6 z-50 ${className} md:bottom-24`}>
      <div className="group relative">
        <Button
          variant="primary"
          size="lg"
          onClick={onClick}
          aria-label={ariaLabel}
          className="rounded-full w-14 h-14 p-0 shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out touch-manipulation transform hover:scale-110 hover:rotate-12"
        >
          <Plus className="h-6 w-6" />
        </Button>

        {tooltip && (
          <div className="absolute hidden group-hover:block bottom-full left-1/2 transform -translate-x-1/2 -translate-y-2 bg-gray-900 text-white text-xs rounded py-1 px-2 mb-2 w-max z-50">
            {tooltip}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
          </div>
        )}
      </div>
    </div>
  );
}