'use client';

import React from 'react';
import { FiTrendingUp, FiClock, FiTarget, FiCalendar, FiBarChart2, FiBook } from 'react-icons/fi';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { ProgressTracker, StudyStreak, XPLevel } from '@/components/dashboard/ProgressTracker';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';

interface StudySession {
  id: string;
  date: Date;
  duration: number; // in minutes
  subject: string;
  topics: string[];
  score?: number;
}

interface WeeklyGoal {
  subject: string;
  targetHours: number;
  completedHours: number;
  color: string;
}

const dummyStudySessions: StudySession[] = [
  {
    id: '1',
    date: new Date('2025-08-23'),
    duration: 120,
    subject: 'Physics',
    topics: ['Electromagnetism', 'Magnetic Fields'],
    score: 85
  },
  {
    id: '2',
    date: new Date('2025-08-22'),
    duration: 90,
    subject: 'Mathematics',
    topics: ['Linear Algebra', 'Matrices'],
    score: 92
  },
  {
    id: '3',
    date: new Date('2025-08-21'),
    duration: 75,
    subject: 'Chemistry',
    topics: ['Organic Chemistry', 'Reactions'],
    score: 78
  },
  {
    id: '4',
    date: new Date('2025-08-20'),
    duration: 105,
    subject: 'Physics',
    topics: ['Thermodynamics', 'Heat Transfer'],
    score: 88
  },
  {
    id: '5',
    date: new Date('2025-08-19'),
    duration: 60,
    subject: 'Mathematics',
    topics: ['Calculus', 'Integration'],
    score: 95
  }
];

const dummyWeeklyGoals: WeeklyGoal[] = [
  {
    subject: 'Physics',
    targetHours: 8,
    completedHours: 6.5,
    color: 'bg-blue-500'
  },
  {
    subject: 'Mathematics',
    targetHours: 6,
    completedHours: 4.5,
    color: 'bg-green-500'
  },
  {
    subject: 'Chemistry',
    targetHours: 5,
    completedHours: 3,
    color: 'bg-purple-500'
  }
];

const subjectProgress = [
  { subject: 'Physics', progress: 75, color: 'green' as const },
  { subject: 'Mathematics', progress: 60, color: 'yellow' as const },
  { subject: 'Chemistry', progress: 45, color: 'red' as const }
];

const StudySessionCard: React.FC<{ session: StudySession }> = ({ session }) => {
  const hours = Math.floor(session.duration / 60);
  const minutes = session.duration % 60;
  
  return (
    <Card className="mb-4">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center">
              <FiBook className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{session.subject}</h3>
              <p className="text-sm text-gray-600">
                {session.topics.join(', ')}
              </p>
              <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                <span className="flex items-center">
                  <FiClock className="w-4 h-4 mr-1" />
                  {hours > 0 && `${hours}h `}{minutes}m
                </span>
                <span>
                  {session.date.toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
          {session.score && (
            <div className="text-right">
              <div className="text-2xl font-bold text-primary-600">{session.score}%</div>
              <div className="text-sm text-gray-500">Score</div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

const WeeklyGoalsCard: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <FiTarget className="w-5 h-5 mr-2" />
          Weekly Goals
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {dummyWeeklyGoals.map((goal, index) => {
            const progress = (goal.completedHours / goal.targetHours) * 100;
            const isCompleted = progress >= 100;
            
            return (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">{goal.subject}</span>
                  <span className="text-sm text-gray-600">
                    {goal.completedHours}h / {goal.targetHours}h
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`${goal.color} h-2 rounded-full transition-all duration-300`}
                    style={{ width: `${Math.min(progress, 100)}%` }}
                  ></div>
                </div>
                {isCompleted && (
                  <div className="flex items-center mt-1 text-sm text-green-600">
                    <FiTarget className="w-4 h-4 mr-1" />
                    Goal completed!
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

const StatCard: React.FC<{ title: string; value: string; subtitle: string; icon: React.ElementType; color: string }> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  color
}) => {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-3xl font-bold text-gray-900">{value}</p>
            <p className="text-sm text-gray-500">{subtitle}</p>
          </div>
          <div className={`w-12 h-12 rounded-lg ${color} flex items-center justify-center`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default function ProgressPage() {
  const totalStudyTime = dummyStudySessions.reduce((total, session) => total + session.duration, 0);
  const averageScore = Math.round(
    dummyStudySessions
      .filter(session => session.score)
      .reduce((total, session) => total + (session.score || 0), 0) /
    dummyStudySessions.filter(session => session.score).length
  );
  const studyDays = new Set(dummyStudySessions.map(session => 
    session.date.toDateString()
  )).size;

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <Header />
        <div className="p-6">
          <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Progress Tracking</h1>
          <p className="text-gray-600">Monitor your learning journey and achievements</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Study Time"
            value={`${Math.floor(totalStudyTime / 60)}h ${totalStudyTime % 60}m`}
            subtitle="This week"
            icon={FiClock}
            color="bg-blue-500"
          />
          <StatCard
            title="Average Score"
            value={`${averageScore}%`}
            subtitle="Last 5 sessions"
            icon={FiTrendingUp}
            color="bg-green-500"
          />
          <StatCard
            title="Study Days"
            value={studyDays.toString()}
            subtitle="This week"
            icon={FiCalendar}
            color="bg-purple-500"
          />
          <StatCard
            title="Subjects Active"
            value="3"
            subtitle="Currently studying"
            icon={FiBook}
            color="bg-orange-500"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Progress Trackers */}
          <div className="lg:col-span-1">
            <ProgressTracker subjects={subjectProgress} className="mb-6" />
            <StudyStreak days={7} className="mb-6" />
            <XPLevel xp={1250} level={5} nextMilestone={1500} />
          </div>

          {/* Weekly Goals */}
          <div className="lg:col-span-1">
            <WeeklyGoalsCard />
          </div>

          {/* Recent Activity Chart Placeholder */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FiBarChart2 className="w-5 h-5 mr-2" />
                  Study Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <FiBarChart2 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">Chart visualization</p>
                    <p className="text-xs">Coming soon</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recent Study Sessions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Study Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {dummyStudySessions.slice(0, 5).map((session) => (
                <StudySessionCard key={session.id} session={session} />
              ))}
            </div>
            <button className="mt-4 w-full text-center text-primary-600 hover:text-primary-700 font-medium py-2">
              View All Sessions
            </button>
          </CardContent>
        </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
