import React from 'react';
import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular' | 'rounded';
  width?: string | number;
  height?: string | number;
  lines?: number;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className,
  variant = 'rectangular',
  width,
  height,
  lines = 1
}) => {
  const baseClasses = 'animate-pulse bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-[length:200%_100%]';
  
  const variantClasses = {
    text: 'h-4 rounded-md',
    circular: 'rounded-full',
    rectangular: 'rounded-none',
    rounded: 'rounded-lg'
  };

  const style = {
    width: width || (variant === 'text' ? '100%' : '100%'),
    height: height || (variant === 'text' ? '1rem' : variant === 'circular' ? '3rem' : '3rem')
  };

  if (variant === 'text' && lines > 1) {
    return (
      <div className={cn('space-y-2', className)}>
        {Array.from({ length: lines }).map((_, index) => (
          <div
            key={index}
            className={cn(baseClasses, variantClasses[variant])}
            style={{
              ...style,
              width: index === lines - 1 ? '75%' : style.width
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(baseClasses, variantClasses[variant], className)}
      style={style}
    />
  );
};

// Card skeleton for loading states
export const CardSkeleton: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={cn('card p-6', className)}>
      <div className="flex items-center space-x-4 mb-4">
        <Skeleton variant="circular" width={48} height={48} />
        <div className="flex-1">
          <Skeleton variant="text" height={20} className="mb-2" />
          <Skeleton variant="text" width="60%" height={16} />
        </div>
      </div>
      <Skeleton variant="text" lines={3} className="mb-4" />
      <div className="flex space-x-2">
        <Skeleton variant="rounded" width={80} height={32} />
        <Skeleton variant="rounded" width={100} height={32} />
      </div>
    </div>
  );
};

// Table skeleton
export const TableSkeleton: React.FC<{ rows?: number; columns?: number }> = ({ 
  rows = 5, 
  columns = 4 
}) => {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="flex space-x-4">
          {Array.from({ length: columns }).map((_, colIndex) => (
            <Skeleton
              key={colIndex}
              variant="text"
              height={16}
              width={colIndex === 0 ? '25%' : colIndex === columns - 1 ? '15%' : '20%'}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

// Achievement skeleton
export const AchievementSkeleton: React.FC = () => {
  return (
    <div className="card p-6">
      <div className="flex items-start justify-between mb-4">
        <Skeleton variant="circular" width={48} height={48} />
        <div className="space-y-2">
          <Skeleton variant="rounded" width={60} height={20} />
          <Skeleton variant="text" width={80} height={14} />
        </div>
      </div>
      <Skeleton variant="text" height={18} className="mb-2" />
      <Skeleton variant="text" width="85%" height={14} className="mb-3" />
      <div className="flex justify-between items-center">
        <Skeleton variant="text" width={100} height={12} />
        <Skeleton variant="text" width={60} height={12} />
      </div>
      <div className="mt-3">
        <Skeleton variant="rounded" width="100%" height={8} />
      </div>
    </div>
  );
};

// Study session skeleton
export const StudySessionSkeleton: React.FC = () => {
  return (
    <div className="card p-4 mb-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Skeleton variant="circular" width={40} height={40} />
          <div className="space-y-2">
            <Skeleton variant="text" width={120} height={16} />
            <Skeleton variant="text" width={180} height={14} />
            <div className="flex space-x-4">
              <Skeleton variant="text" width={60} height={12} />
              <Skeleton variant="text" width={80} height={12} />
            </div>
          </div>
        </div>
        <div className="text-right space-y-1">
          <Skeleton variant="text" width={40} height={24} />
          <Skeleton variant="text" width={30} height={12} />
        </div>
      </div>
    </div>
  );
};
