import React, { useState, useEffect } from 'react';
import { FiPlay, FiPause, FiRefreshCw } from 'react-icons/fi';
import { Card, CardContent } from '@/components/ui/Card';

interface StudyTimerProps {
  initialMinutes?: number;
  onComplete?: () => void;
  className?: string;
}

export const StudyTimer: React.FC<StudyTimerProps> = ({
  initialMinutes = 25,
  onComplete,
  className,
}) => {
  const [seconds, setSeconds] = useState(initialMinutes * 60);
  const [isActive, setIsActive] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((prevSeconds) => prevSeconds - 1);
      }, 1000);
    } else if (seconds === 0) {
      if (interval) clearInterval(interval);
      setIsActive(false);
      setShowNotification(true);
      if (onComplete) onComplete();
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, seconds, onComplete]);

  const toggleTimer = () => {
    setIsActive(!isActive);
    setShowNotification(false);
  };

  const resetTimer = () => {
    setSeconds(initialMinutes * 60);
    setIsActive(false);
    setShowNotification(false);
  };

  const formatTime = () => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };

  const progress = (seconds / (initialMinutes * 60)) * 100;

  return (
    <Card className={className}>
      <CardContent className="p-4">
        <div className="flex flex-col items-center">
          <h3 className="text-lg font-semibold mb-2">Study Timer</h3>
          
          <div className="relative w-32 h-32 mb-4">
            {/* Progress circle */}
            <svg className="w-full h-full" viewBox="0 0 100 100">
              {/* Background circle */}
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="8"
              />
              {/* Progress circle */}
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke={isActive ? '#4f46e5' : '#9ca3af'}
                strokeWidth="8"
                strokeDasharray="283"
                strokeDashoffset={283 - (283 * progress) / 100}
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold">{formatTime()}</span>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={toggleTimer}
              className="p-2 rounded-full bg-primary-100 text-primary-600 hover:bg-primary-200"
            >
              {isActive ? <FiPause size={20} /> : <FiPlay size={20} />}
            </button>
            <button
              onClick={resetTimer}
              className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"
            >
              <FiRefreshCw size={20} />
            </button>
          </div>
          
          {showNotification && (
            <div className="mt-4 p-2 bg-green-100 text-green-800 rounded-md text-sm text-center">
              Time's up! Take a break or start a new session.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};