import React, { useState, useEffect } from 'react';
import { FiX, FiCheck, FiAlertTriangle, FiInfo, FiAlertCircle } from 'react-icons/fi';
import { cn } from '@/lib/utils';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastProps {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  duration?: number;
  onRemove: (id: string) => void;
}

const toastIcons = {
  success: FiCheck,
  error: FiAlertCircle,
  warning: FiAlertTriangle,
  info: FiInfo,
};

const toastStyles = {
  success: {
    container: 'bg-white border-l-4 border-green-500 shadow-lg shadow-green-500/10',
    icon: 'bg-green-100 text-green-600',
    title: 'text-green-800'
  },
  error: {
    container: 'bg-white border-l-4 border-red-500 shadow-lg shadow-red-500/10',
    icon: 'bg-red-100 text-red-600',
    title: 'text-red-800'
  },
  warning: {
    container: 'bg-white border-l-4 border-yellow-500 shadow-lg shadow-yellow-500/10',
    icon: 'bg-yellow-100 text-yellow-600',
    title: 'text-yellow-800'
  },
  info: {
    container: 'bg-white border-l-4 border-blue-500 shadow-lg shadow-blue-500/10',
    icon: 'bg-blue-100 text-blue-600',
    title: 'text-blue-800'
  }
};

export const Toast: React.FC<ToastProps> = ({
  id,
  type,
  title,
  message,
  duration = 5000,
  onRemove
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const Icon = toastIcons[type];
  const styles = toastStyles[type];

  useEffect(() => {
    // Animate in
    setTimeout(() => setIsVisible(true), 10);

    // Auto-remove after duration
    const timer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(() => onRemove(id), 300);
    }, duration);

    return () => clearTimeout(timer);
  }, [id, duration, onRemove]);

  const handleRemove = () => {
    setIsExiting(true);
    setTimeout(() => onRemove(id), 300);
  };

  return (
    <div
      className={cn(
        'transform transition-all duration-300 ease-out max-w-sm w-full',
        isVisible && !isExiting ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      )}
    >
      <div className={cn(
        'rounded-xl p-4 backdrop-blur-sm',
        styles.container
      )}>
        <div className="flex items-start">
          <div className={cn(
            'flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center',
            styles.icon
          )}>
            <Icon className="w-4 h-4" />
          </div>
          
          <div className="ml-3 flex-1">
            <h4 className={cn('text-sm font-semibold', styles.title)}>
              {title}
            </h4>
            {message && (
              <p className="text-sm text-gray-600 mt-1">{message}</p>
            )}
          </div>
          
          <button
            onClick={handleRemove}
            className="ml-4 flex-shrink-0 p-1 rounded-md hover:bg-gray-100 transition-colors duration-200"
          >
            <FiX className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>
    </div>
  );
};

interface ToastContainerProps {
  toasts: Array<{
    id: string;
    type: ToastType;
    title: string;
    message?: string;
    duration?: number;
  }>;
  onRemove: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onRemove }) => {
  return (
    <div className="fixed top-4 right-4 z-50 space-y-3">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          {...toast}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
};

// Hook for managing toasts
export const useToasts = () => {
  const [toasts, setToasts] = useState<Array<{
    id: string;
    type: ToastType;
    title: string;
    message?: string;
    duration?: number;
  }>>([]);

  const addToast = (toast: Omit<typeof toasts[0], 'id'>) => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { ...toast, id }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  return {
    toasts,
    addToast,
    removeToast,
    showSuccess: (title: string, message?: string) => addToast({ type: 'success', title, message }),
    showError: (title: string, message?: string) => addToast({ type: 'error', title, message }),
    showWarning: (title: string, message?: string) => addToast({ type: 'warning', title, message }),
    showInfo: (title: string, message?: string) => addToast({ type: 'info', title, message }),
  };
};
