import React from 'react';
import { cn } from '@/lib/utils';

interface ModernCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'elevated' | 'gradient' | 'glass';
  hover?: boolean;
  glow?: boolean;
}

export const ModernCard: React.FC<ModernCardProps> = ({
  children,
  className,
  variant = 'default',
  hover = true,
  glow = false
}) => {
  const baseClasses = 'relative overflow-hidden';
  
  const variantClasses = {
    default: 'card',
    elevated: 'card-elevated',
    gradient: 'card-gradient',
    glass: 'glass-card rounded-2xl'
  };

  const classes = cn(
    baseClasses,
    variantClasses[variant],
    hover && 'hover-lift',
    glow && 'hover-glow',
    className
  );

  return (
    <div className={classes}>
      {/* Optional floating gradient background */}
      {variant === 'gradient' && (
        <div className="floating-gradient" />
      )}
      
      {children}
      
      {/* Subtle shine effect on hover */}
      {hover && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 -translate-x-full transition-all duration-700 group-hover:translate-x-full group-hover:opacity-100" />
      )}
    </div>
  );
};

interface ModernCardHeaderProps {
  children: React.ReactNode;
  className?: string;
  gradient?: boolean;
}

export const ModernCardHeader: React.FC<ModernCardHeaderProps> = ({
  children,
  className,
  gradient = false
}) => {
  return (
    <div className={cn(
      'p-6 pb-4',
      gradient && 'bg-gradient-to-r from-primary-50 to-purple-50',
      className
    )}>
      {children}
    </div>
  );
};

interface ModernCardContentProps {
  children: React.ReactNode;
  className?: string;
}

export const ModernCardContent: React.FC<ModernCardContentProps> = ({
  children,
  className
}) => {
  return (
    <div className={cn('p-6 pt-0', className)}>
      {children}
    </div>
  );
};

interface ModernCardTitleProps {
  children: React.ReactNode;
  className?: string;
  gradient?: boolean;
}

export const ModernCardTitle: React.FC<ModernCardTitleProps> = ({
  children,
  className,
  gradient = false
}) => {
  return (
    <h3 className={cn(
      'text-lg font-semibold',
      gradient ? 'text-gradient-primary' : 'text-gray-900',
      className
    )}>
      {children}
    </h3>
  );
};
