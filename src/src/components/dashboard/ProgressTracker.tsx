import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

interface SubjectProgress {
  subject: string;
  progress: number;
  color: 'green' | 'yellow' | 'red';
}

interface ProgressTrackerProps {
  subjects: SubjectProgress[];
  className?: string;
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({ subjects, className }) => {
  const colorMap = {
    green: 'bg-green-500',
    yellow: 'bg-yellow-500',
    red: 'bg-red-500',
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Your Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {subjects.map((subject, index) => (
            <div key={index}>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium">{subject.subject}</span>
                <span>{subject.progress}% mastery</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`${colorMap[subject.color]} h-2 rounded-full`}
                  style={{ width: `${subject.progress}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export const StudyStreak: React.FC<{ days: number; className?: string }> = ({ days, className }) => {
  return (
    <Card className={className}>
      <CardContent className="p-4 flex items-center">
        <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center mr-4">
          <span className="text-2xl font-bold text-primary-600">{days}</span>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Day Streak</h3>
          <p className="text-sm text-gray-500">Keep it up!</p>
        </div>
      </CardContent>
    </Card>
  );
};

export const XPLevel: React.FC<{ xp: number; level: number; nextMilestone: number; className?: string }> = ({
  xp,
  level,
  nextMilestone,
  className,
}) => {
  const progress = (xp / nextMilestone) * 100;

  return (
    <Card className={className}>
      <CardContent className="p-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-semibold">Level {level}</h3>
          <span className="text-sm text-gray-500">{xp}/{nextMilestone} XP</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className="bg-primary-600 h-2.5 rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="text-sm text-gray-500 mt-2">{Math.round(nextMilestone - xp)} XP until next level</p>
      </CardContent>
    </Card>
  );
};