import React, { useState } from 'react';
import { FiPlus, FiUpload, FiMic, FiBookOpen, FiHelpCircle } from 'react-icons/fi';
import { cn } from '@/lib/utils';

interface FABAction {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  color?: string;
}

interface FloatingActionButtonProps {
  actions?: FABAction[];
  className?: string;
}

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  actions = [],
  className
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const defaultActions: FABAction[] = [
    {
      icon: <FiUpload className="w-5 h-5" />,
      label: 'Upload Materials',
      onClick: () => console.log('Upload materials'),
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      icon: <FiMic className="w-5 h-5" />,
      label: 'Voice Note',
      onClick: () => console.log('Voice note'),
      color: 'bg-purple-500 hover:bg-purple-600'
    },
    {
      icon: <FiBookOpen className="w-5 h-5" />,
      label: 'Quick Study',
      onClick: () => console.log('Quick study'),
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      icon: <FiHelpCircle className="w-5 h-5" />,
      label: 'Ask AI',
      onClick: () => console.log('Ask AI'),
      color: 'bg-orange-500 hover:bg-orange-600'
    }
  ];

  const finalActions = actions.length > 0 ? actions : defaultActions;

  return (
    <div className={cn('fixed bottom-6 right-6 z-50', className)}>
      {/* Action buttons */}
      <div className={cn(
        'flex flex-col-reverse space-y-reverse space-y-3 mb-3 transition-all duration-300',
        isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      )}>
        {finalActions.map((action, index) => (
          <div key={index} className="relative group">
            {/* Tooltip */}
            <div className="absolute right-16 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none">
              <div className="bg-gray-900 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap shadow-lg">
                {action.label}
                <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-gray-900"></div>
              </div>
            </div>
            
            {/* Action Button */}
            <button
              onClick={() => {
                action.onClick();
                setIsOpen(false);
              }}
              className={cn(
                'w-12 h-12 rounded-full text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 flex items-center justify-center',
                action.color || 'bg-gray-600 hover:bg-gray-700'
              )}
            >
              {action.icon}
            </button>
          </div>
        ))}
      </div>

      {/* Main FAB */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'w-16 h-16 rounded-full bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group',
          isOpen && 'rotate-45'
        )}
      >
        <FiPlus className="w-6 h-6 transition-transform duration-300" />
        
        {/* Ripple effect */}
        <div className="absolute inset-0 rounded-full bg-white/20 scale-0 group-active:scale-100 transition-transform duration-150"></div>
        
        {/* Pulse animation when closed */}
        {!isOpen && (
          <div className="absolute inset-0 rounded-full bg-primary-600 animate-ping opacity-20"></div>
        )}
      </button>
    </div>
  );
};

// Simpler quick action FAB
export const QuickActionFAB: React.FC<{
  icon: React.ReactNode;
  onClick: () => void;
  className?: string;
  color?: string;
}> = ({ icon, onClick, className, color = 'bg-primary-600' }) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        'fixed bottom-6 right-6 w-14 h-14 rounded-full text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 flex items-center justify-center z-50 group',
        color,
        className
      )}
    >
      {icon}
      
      {/* Ripple effect */}
      <div className="absolute inset-0 rounded-full bg-white/20 scale-0 group-active:scale-100 transition-transform duration-150"></div>
      
      {/* Subtle pulse */}
      <div className="absolute inset-0 rounded-full bg-current animate-ping opacity-10"></div>
    </button>
  );
};
