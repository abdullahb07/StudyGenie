import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { getDaysRemaining } from '@/lib/utils';

interface Deadline {
  id: string;
  title: string;
  description: string;
  date: Date;
  type: 'exam' | 'assignment' | 'project' | 'other';
}

interface DeadlinesProps {
  deadlines: Deadline[];
  className?: string;
}

export const Deadlines: React.FC<DeadlinesProps> = ({ deadlines, className }) => {
  // Sort deadlines by date (closest first)
  const sortedDeadlines = [...deadlines].sort((a, b) => a.date.getTime() - b.date.getTime());

  const getUrgencyClasses = (deadline: Deadline) => {
    const daysRemaining = getDaysRemaining(deadline.date);
    
    if (daysRemaining <= 2) {
      return {
        border: 'border-red-200',
        bg: 'bg-red-50',
        text: 'text-red-800',
        description: 'text-red-700',
      };
    } else if (daysRemaining <= 7) {
      return {
        border: 'border-yellow-200',
        bg: 'bg-yellow-50',
        text: 'text-yellow-800',
        description: 'text-yellow-700',
      };
    } else {
      return {
        border: 'border-gray-200',
        bg: 'bg-gray-50',
        text: 'text-gray-800',
        description: 'text-gray-700',
      };
    }
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Upcoming Deadlines</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sortedDeadlines.map((deadline) => {
            const classes = getUrgencyClasses(deadline);
            const daysRemaining = getDaysRemaining(deadline.date);
            
            return (
              <div 
                key={deadline.id} 
                className={`p-3 border rounded-lg ${classes.border} ${classes.bg}`}
              >
                <div className="flex justify-between items-center">
                  <h3 className={`font-medium ${classes.text}`}>{deadline.title}</h3>
                  <span className={`text-sm font-medium ${classes.text}`}>
                    {daysRemaining} {daysRemaining === 1 ? 'day' : 'days'}
                  </span>
                </div>
                <p className={`text-sm ${classes.description}`}>{deadline.description}</p>
              </div>
            );
          })}

          {deadlines.length === 0 && (
            <p className="text-gray-500 text-center py-4">No upcoming deadlines</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export const mockDeadlines: Deadline[] = [
  {
    id: '1',
    title: 'Physics Exam',
    description: 'Chapters 5 & 6: Thermodynamics',
    date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    type: 'exam',
  },
  {
    id: '2',
    title: 'Math Assignment',
    description: 'Calculus Problem Set #4',
    date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    type: 'assignment',
  },
  {
    id: '3',
    title: 'Chemistry Lab',
    description: 'Acid-Base Reactions',
    date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
    type: 'project',
  },
];