import React from 'react';

interface LoadingSkeletonProps {
  type?: 'task' | 'card' | 'text' | 'avatar' | 'button';
  count?: number;
  className?: string;
}

export default function LoadingSkeleton({
  type = 'card',
  count = 1,
  className = ''
}: LoadingSkeletonProps) {
  const baseClasses = "animate-pulse bg-gray-200 rounded-md";

  const getHeightWidthClasses = () => {
    switch(type) {
      case 'task':
        return 'h-20 w-full';
      case 'card':
        return 'h-32 w-full';
      case 'text':
        return 'h-4 w-full';
      case 'avatar':
        return 'h-10 w-10 rounded-full';
      case 'button':
        return 'h-10 w-24 rounded';
      default:
        return 'h-24 w-full';
    }
  };

  const skeletonItems = Array.from({ length: count }, (_, index) => (
    <div
      key={index}
      className={`${baseClasses} ${getHeightWidthClasses()} ${className}`}
    />
  ));

  return <>{skeletonItems}</>;
}