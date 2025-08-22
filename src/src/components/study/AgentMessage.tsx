import React from 'react';
import { FiBook, FiMessageSquare, FiBarChart2, FiAward } from 'react-icons/fi';
import { cn } from '@/lib/utils';

type AgentType = 'guide' | 'explainer' | 'quiz' | 'coach';

interface AgentMessageProps {
  agent: AgentType;
  message: string | React.ReactNode;
  className?: string;
}

const agentConfig = {
  guide: {
    icon: FiBook,
    bgColor: 'bg-primary-100',
    textColor: 'text-primary-600',
    messageBg: 'bg-primary-50',
    titleColor: 'text-primary-800',
    title: 'Guide Agent',
  },
  explainer: {
    icon: FiMessageSquare,
    bgColor: 'bg-secondary-100',
    textColor: 'text-secondary-600',
    messageBg: 'bg-secondary-50',
    titleColor: 'text-secondary-800',
    title: 'Explainer Agent',
  },
  quiz: {
    icon: FiBarChart2,
    bgColor: 'bg-accent-100',
    textColor: 'text-accent-600',
    messageBg: 'bg-accent-50',
    titleColor: 'text-accent-800',
    title: 'Quiz Agent',
  },
  coach: {
    icon: FiAward,
    bgColor: 'bg-green-100',
    textColor: 'text-green-600',
    messageBg: 'bg-green-50',
    titleColor: 'text-green-800',
    title: 'Coach Agent',
  },
};

export const AgentMessage: React.FC<AgentMessageProps> = ({ agent, message, className }) => {
  const config = agentConfig[agent];
  const Icon = config.icon;

  return (
    <div className={cn('flex items-start', className)}>
      <div className={cn('w-10 h-10 rounded-full flex items-center justify-center mr-3', config.bgColor)}>
        <Icon className={cn('w-5 h-5', config.textColor)} />
      </div>
      <div className={cn('rounded-lg p-3 max-w-[80%]', config.messageBg)}>
        <p className={cn('text-sm font-medium', config.titleColor)}>{config.title}</p>
        {typeof message === 'string' ? (
          <p className="text-gray-700">{message}</p>
        ) : (
          message
        )}
      </div>
    </div>
  );
};

interface UserMessageProps {
  message: string | React.ReactNode;
  className?: string;
}

export const UserMessage: React.FC<UserMessageProps> = ({ message, className }) => {
  return (
    <div className={cn('flex items-start justify-end', className)}>
      <div className="bg-gray-100 rounded-lg p-3 max-w-[80%]">
        {typeof message === 'string' ? (
          <p>{message}</p>
        ) : (
          message
        )}
      </div>
    </div>
  );
};