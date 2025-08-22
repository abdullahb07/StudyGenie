import React from 'react';
import { FiAward, FiBarChart2, FiBook, FiClock, FiStar } from 'react-icons/fi';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

type AchievementType = 'streak' | 'quiz' | 'chapter' | 'time' | 'milestone';

interface Achievement {
  id: string;
  type: AchievementType;
  title: string;
  description: string;
  date?: Date;
  unlocked: boolean;
}

interface AchievementCardProps {
  achievement: Achievement;
}

const iconMap: Record<AchievementType, React.ElementType> = {
  streak: FiAward,
  quiz: FiBarChart2,
  chapter: FiBook,
  time: FiClock,
  milestone: FiStar,
};

const colorMap: Record<AchievementType, { bg: string; text: string }> = {
  streak: { bg: 'bg-primary-100', text: 'text-primary-600' },
  quiz: { bg: 'bg-secondary-100', text: 'text-secondary-600' },
  chapter: { bg: 'bg-accent-100', text: 'text-accent-600' },
  time: { bg: 'bg-green-100', text: 'text-green-600' },
  milestone: { bg: 'bg-purple-100', text: 'text-purple-600' },
};

const AchievementCard: React.FC<AchievementCardProps> = ({ achievement }) => {
  const Icon = iconMap[achievement.type];
  const colors = colorMap[achievement.type];

  return (
    <div className="flex items-center">
      <div className={`w-12 h-12 rounded-lg ${colors.bg} flex items-center justify-center mr-4`}>
        <Icon className={`w-6 h-6 ${colors.text}`} />
      </div>
      <div>
        <h3 className="font-medium">{achievement.title}</h3>
        <p className="text-sm text-gray-500">{achievement.description}</p>
      </div>
    </div>
  );
};

interface AchievementsListProps {
  achievements: Achievement[];
  limit?: number;
  showViewAll?: boolean;
  className?: string;
}

export const AchievementsList: React.FC<AchievementsListProps> = ({
  achievements,
  limit = 3,
  showViewAll = true,
  className,
}) => {
  const displayedAchievements = achievements.slice(0, limit);

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Recent Achievements</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {displayedAchievements.map((achievement) => (
            <AchievementCard key={achievement.id} achievement={achievement} />
          ))}
        </div>
        {showViewAll && achievements.length > limit && (
          <button className="mt-4 text-sm text-primary-600 font-medium hover:text-primary-700">
            View All Achievements
          </button>
        )}
      </CardContent>
    </Card>
  );
};

export const mockAchievements: Achievement[] = [
  {
    id: '1',
    type: 'streak',
    title: '5-Day Streak',
    description: 'Studied for 5 consecutive days',
    unlocked: true,
  },
  {
    id: '2',
    type: 'quiz',
    title: 'Quiz Master',
    description: 'Scored 90%+ on 5 quizzes',
    unlocked: true,
  },
  {
    id: '3',
    type: 'chapter',
    title: 'Chapter Champion',
    description: 'Completed Physics Chapter 4',
    unlocked: true,
  },
  {
    id: '4',
    type: 'time',
    title: 'Focus Mode',
    description: 'Studied for 3 hours without breaks',
    unlocked: true,
  },
  {
    id: '5',
    type: 'milestone',
    title: 'Knowledge Explorer',
    description: 'Reached Level 5',
    unlocked: true,
  },
];