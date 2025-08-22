'use client';

import React, { useState } from 'react';
import { FiAward, FiBarChart2, FiBook, FiClock, FiStar, FiLock, FiTrendingUp } from 'react-icons/fi';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';

type AchievementType = 'streak' | 'quiz' | 'chapter' | 'time' | 'milestone' | 'special';

interface Achievement {
  id: string;
  type: AchievementType;
  title: string;
  description: string;
  dateUnlocked?: Date;
  unlocked: boolean;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  xpReward: number;
  progress?: {
    current: number;
    target: number;
  };
}

const iconMap: Record<AchievementType, React.ElementType> = {
  streak: FiAward,
  quiz: FiBarChart2,
  chapter: FiBook,
  time: FiClock,
  milestone: FiStar,
  special: FiTrendingUp,
};

const rarityColors = {
  common: { bg: 'bg-gray-100', text: 'text-gray-600', border: 'border-gray-300' },
  rare: { bg: 'bg-blue-100', text: 'text-blue-600', border: 'border-blue-300' },
  epic: { bg: 'bg-purple-100', text: 'text-purple-600', border: 'border-purple-300' },
  legendary: { bg: 'bg-yellow-100', text: 'text-yellow-600', border: 'border-yellow-300' },
};

const typeColors: Record<AchievementType, { bg: string; text: string }> = {
  streak: { bg: 'bg-orange-100', text: 'text-orange-600' },
  quiz: { bg: 'bg-green-100', text: 'text-green-600' },
  chapter: { bg: 'bg-blue-100', text: 'text-blue-600' },
  time: { bg: 'bg-purple-100', text: 'text-purple-600' },
  milestone: { bg: 'bg-yellow-100', text: 'text-yellow-600' },
  special: { bg: 'bg-pink-100', text: 'text-pink-600' },
};

const dummyAchievements: Achievement[] = [
  // Unlocked Achievements
  {
    id: '1',
    type: 'streak',
    title: 'Getting Started',
    description: 'Complete your first study session',
    dateUnlocked: new Date('2025-08-15'),
    unlocked: true,
    rarity: 'common',
    xpReward: 50
  },
  {
    id: '2',
    type: 'streak',
    title: '3-Day Warrior',
    description: 'Study for 3 consecutive days',
    dateUnlocked: new Date('2025-08-17'),
    unlocked: true,
    rarity: 'common',
    xpReward: 100
  },
  {
    id: '3',
    type: 'streak',
    title: 'Week Champion',
    description: 'Study for 7 consecutive days',
    dateUnlocked: new Date('2025-08-21'),
    unlocked: true,
    rarity: 'rare',
    xpReward: 250
  },
  {
    id: '4',
    type: 'quiz',
    title: 'Quick Learner',
    description: 'Score 80%+ on your first quiz',
    dateUnlocked: new Date('2025-08-16'),
    unlocked: true,
    rarity: 'common',
    xpReward: 75
  },
  {
    id: '5',
    type: 'quiz',
    title: 'Quiz Master',
    description: 'Score 90%+ on 5 quizzes',
    dateUnlocked: new Date('2025-08-20'),
    unlocked: true,
    rarity: 'rare',
    xpReward: 200
  },
  {
    id: '6',
    type: 'chapter',
    title: 'Chapter Completion',
    description: 'Complete your first chapter',
    dateUnlocked: new Date('2025-08-18'),
    unlocked: true,
    rarity: 'common',
    xpReward: 150
  },
  {
    id: '7',
    type: 'time',
    title: 'Focused Mind',
    description: 'Study for 2 hours without a break',
    dateUnlocked: new Date('2025-08-19'),
    unlocked: true,
    rarity: 'rare',
    xpReward: 300
  },
  {
    id: '8',
    type: 'milestone',
    title: 'Knowledge Seeker',
    description: 'Reach Level 5',
    dateUnlocked: new Date('2025-08-22'),
    unlocked: true,
    rarity: 'epic',
    xpReward: 500
  },

  // Locked Achievements (In Progress)
  {
    id: '9',
    type: 'streak',
    title: 'Monthly Dedication',
    description: 'Study for 30 consecutive days',
    unlocked: false,
    rarity: 'epic',
    xpReward: 1000,
    progress: { current: 7, target: 30 }
  },
  {
    id: '10',
    type: 'quiz',
    title: 'Perfect Score',
    description: 'Get 100% on any quiz',
    unlocked: false,
    rarity: 'rare',
    xpReward: 400,
    progress: { current: 95, target: 100 }
  },
  {
    id: '11',
    type: 'quiz',
    title: 'Quiz Legend',
    description: 'Score 95%+ on 10 quizzes',
    unlocked: false,
    rarity: 'legendary',
    xpReward: 1500,
    progress: { current: 3, target: 10 }
  },
  {
    id: '12',
    type: 'chapter',
    title: 'Subject Master',
    description: 'Complete all chapters in one subject',
    unlocked: false,
    rarity: 'epic',
    xpReward: 750,
    progress: { current: 2, target: 4 }
  },
  {
    id: '13',
    type: 'time',
    title: 'Marathon Student',
    description: 'Study for 5 hours in one day',
    unlocked: false,
    rarity: 'epic',
    xpReward: 600,
    progress: { current: 3.5, target: 5 }
  },
  {
    id: '14',
    type: 'milestone',
    title: 'Scholar',
    description: 'Reach Level 10',
    unlocked: false,
    rarity: 'legendary',
    xpReward: 2000,
    progress: { current: 5, target: 10 }
  },
  {
    id: '15',
    type: 'special',
    title: 'Early Bird',
    description: 'Start studying before 7 AM for 7 days',
    unlocked: false,
    rarity: 'rare',
    xpReward: 350,
    progress: { current: 2, target: 7 }
  },
  {
    id: '16',
    type: 'special',
    title: 'Night Owl',
    description: 'Study after 10 PM for 5 days',
    unlocked: false,
    rarity: 'rare',
    xpReward: 300,
    progress: { current: 1, target: 5 }
  }
];

const AchievementCard: React.FC<{ achievement: Achievement }> = ({ achievement }) => {
  const Icon = iconMap[achievement.type];
  const typeColor = typeColors[achievement.type];
  const rarityColor = rarityColors[achievement.rarity];
  
  return (
    <Card className={`${achievement.unlocked ? '' : 'opacity-75'} ${rarityColor.border} border-2 hover:shadow-lg transition-shadow`}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-12 h-12 rounded-lg ${achievement.unlocked ? typeColor.bg : 'bg-gray-200'} flex items-center justify-center`}>
            {achievement.unlocked ? (
              <Icon className={`w-6 h-6 ${typeColor.text}`} />
            ) : (
              <FiLock className="w-6 h-6 text-gray-400" />
            )}
          </div>
          <div className="text-right">
            <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${rarityColor.bg} ${rarityColor.text} mb-2`}>
              {achievement.rarity.charAt(0).toUpperCase() + achievement.rarity.slice(1)}
            </span>
            <div className="text-sm font-medium text-gray-600">+{achievement.xpReward} XP</div>
          </div>
        </div>
        
        <h3 className={`font-semibold mb-2 ${achievement.unlocked ? 'text-gray-900' : 'text-gray-500'}`}>
          {achievement.title}
        </h3>
        <p className={`text-sm mb-3 ${achievement.unlocked ? 'text-gray-600' : 'text-gray-400'}`}>
          {achievement.description}
        </p>
        
        {achievement.unlocked && achievement.dateUnlocked && (
          <div className="text-xs text-gray-500">
            Unlocked on {achievement.dateUnlocked.toLocaleDateString()}
          </div>
        )}
        
        {!achievement.unlocked && achievement.progress && (
          <div className="mt-3">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Progress</span>
              <span>{achievement.progress.current} / {achievement.progress.target}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary-600 h-2 rounded-full"
                style={{ width: `${(achievement.progress.current / achievement.progress.target) * 100}%` }}
              ></div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default function AchievementsPage() {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'unlocked' | 'locked'>('all');
  const [selectedType, setSelectedType] = useState<AchievementType | 'all'>('all');

  const unlockedAchievements = dummyAchievements.filter(a => a.unlocked);
  const lockedAchievements = dummyAchievements.filter(a => !a.unlocked);
  const totalXP = unlockedAchievements.reduce((sum, a) => sum + a.xpReward, 0);

  let filteredAchievements = dummyAchievements;
  
  if (selectedFilter === 'unlocked') {
    filteredAchievements = unlockedAchievements;
  } else if (selectedFilter === 'locked') {
    filteredAchievements = lockedAchievements;
  }
  
  if (selectedType !== 'all') {
    filteredAchievements = filteredAchievements.filter(a => a.type === selectedType);
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <Header />
        <div className="p-6">
          <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Achievements</h1>
          <p className="text-gray-600">Track your learning milestones and unlock rewards</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">{unlockedAchievements.length}</div>
              <div className="text-sm text-gray-600">Achievements Unlocked</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-yellow-600 mb-2">{totalXP}</div>
              <div className="text-sm text-gray-600">Total XP Earned</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {Math.round((unlockedAchievements.length / dummyAchievements.length) * 100)}%
              </div>
              <div className="text-sm text-gray-600">Completion Rate</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                {unlockedAchievements.filter(a => a.rarity === 'legendary').length}
              </div>
              <div className="text-sm text-gray-600">Legendary Badges</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-4">
            <div className="flex space-x-2">
              <button
                onClick={() => setSelectedFilter('all')}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  selectedFilter === 'all'
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                All ({dummyAchievements.length})
              </button>
              <button
                onClick={() => setSelectedFilter('unlocked')}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  selectedFilter === 'unlocked'
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                Unlocked ({unlockedAchievements.length})
              </button>
              <button
                onClick={() => setSelectedFilter('locked')}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  selectedFilter === 'locked'
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                Locked ({lockedAchievements.length})
              </button>
            </div>
            
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as AchievementType | 'all')}
              className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium bg-white text-gray-600"
            >
              <option value="all">All Categories</option>
              <option value="streak">Study Streaks</option>
              <option value="quiz">Quiz Performance</option>
              <option value="chapter">Chapter Completion</option>
              <option value="time">Study Time</option>
              <option value="milestone">Milestones</option>
              <option value="special">Special</option>
            </select>
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAchievements.map((achievement) => (
            <AchievementCard key={achievement.id} achievement={achievement} />
          ))}
        </div>

        {filteredAchievements.length === 0 && (
          <div className="text-center py-12">
            <FiAward className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-500 mb-2">No achievements found</h3>
            <p className="text-gray-400">Try adjusting your filters to see more achievements.</p>
          </div>
        )}
          </div>
        </div>
      </div>
    </div>
  );
}
