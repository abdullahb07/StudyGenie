import React from 'react';
import { cn } from '@/lib/utils';

interface ModernButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  gradient?: boolean;
  glow?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export const ModernButton: React.FC<ModernButtonProps> = ({
  variant = 'primary',
  size = 'md',
  gradient = true,
  glow = false,
  loading = false,
  icon,
  children,
  className,
  disabled,
  ...props
}) => {
  const baseClasses = 'btn group relative overflow-hidden';
  
  const variantClasses = {
    primary: gradient ? 'btn-primary' : 'bg-primary-600 text-white hover:bg-primary-700',
    secondary: gradient ? 'btn-secondary' : 'bg-secondary-600 text-white hover:bg-secondary-700',
    accent: gradient ? 'btn-accent' : 'bg-accent-600 text-white hover:bg-accent-700',
    outline: 'btn-outline',
    ghost: 'btn-ghost'
  };

  const sizeClasses = {
    sm: 'h-9 px-4 text-sm',
    md: 'h-11 px-6 text-sm',
    lg: 'h-12 px-8 text-base',
    xl: 'h-14 px-10 text-lg'
  };

  const classes = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    glow && 'hover-glow',
    (disabled || loading) && 'opacity-50 cursor-not-allowed',
    className
  );

  return (
    <button
      className={classes}
      disabled={disabled || loading}
      {...props}
    >
      {/* Ripple effect */}
      <div className="absolute inset-0 bg-white/20 rounded-xl scale-0 group-active:scale-100 transition-transform duration-150" />
      
      {/* Content */}
      <div className="relative flex items-center space-x-2">
        {loading ? (
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : icon ? (
          <span className="w-4 h-4">{icon}</span>
        ) : null}
        <span>{children}</span>
      </div>
    </button>
  );
};

interface ModernIconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  glow?: boolean;
}

export const ModernIconButton: React.FC<ModernIconButtonProps> = ({
  icon,
  variant = 'ghost',
  size = 'md',
  glow = false,
  className,
  ...props
}) => {
  const baseClasses = 'btn group relative overflow-hidden aspect-square p-0';
  
  const variantClasses = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    ghost: 'btn-ghost',
    outline: 'btn-outline'
  };

  const sizeClasses = {
    sm: 'w-9 h-9',
    md: 'w-11 h-11',
    lg: 'w-12 h-12'
  };

  const classes = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    glow && 'hover-glow',
    className
  );

  return (
    <button className={classes} {...props}>
      <div className="relative w-5 h-5">
        {icon}
      </div>
    </button>
  );
};
