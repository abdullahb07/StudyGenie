'use client';

import React from 'react';
import { FiBook, FiClock, FiCheckCircle, FiCircle, FiCalendar } from 'react-icons/fi';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';

interface Chapter {
  id: string;
  title: string;
  description: string;
  duration: string;
  completed: boolean;
  topics: string[];
  dueDate?: Date;
}

interface Subject {
  id: string;
  name: string;
  color: string;
  progress: number;
  chapters: Chapter[];
}

const dummySyllabusData: Subject[] = [
  {
    id: '1',
    name: 'Physics',
    color: 'bg-blue-500',
    progress: 75,
    chapters: [
      {
        id: '1',
        title: 'Mechanics',
        description: 'Newton\'s laws, kinematics, and dynamics',
        duration: '2 weeks',
        completed: true,
        topics: ['Newton\'s Laws', 'Projectile Motion', 'Work and Energy', 'Momentum'],
        dueDate: new Date('2025-09-01')
      },
      {
        id: '2',
        title: 'Thermodynamics',
        description: 'Heat, temperature, and energy transfer',
        duration: '3 weeks',
        completed: true,
        topics: ['Heat Transfer', 'Laws of Thermodynamics', 'Entropy', 'Heat Engines'],
        dueDate: new Date('2025-09-15')
      },
      {
        id: '3',
        title: 'Electromagnetism',
        description: 'Electric and magnetic fields, circuits',
        duration: '4 weeks',
        completed: false,
        topics: ['Electric Fields', 'Magnetic Fields', 'Electromagnetic Induction', 'AC/DC Circuits'],
        dueDate: new Date('2025-10-15')
      },
      {
        id: '4',
        title: 'Optics',
        description: 'Light behavior, lenses, and mirrors',
        duration: '2 weeks',
        completed: false,
        topics: ['Ray Optics', 'Wave Optics', 'Interference', 'Diffraction'],
        dueDate: new Date('2025-11-01')
      }
    ]
  },
  {
    id: '2',
    name: 'Mathematics',
    color: 'bg-green-500',
    progress: 60,
    chapters: [
      {
        id: '5',
        title: 'Calculus',
        description: 'Derivatives, integrals, and applications',
        duration: '4 weeks',
        completed: true,
        topics: ['Limits', 'Derivatives', 'Integrals', 'Applications'],
        dueDate: new Date('2025-09-10')
      },
      {
        id: '6',
        title: 'Linear Algebra',
        description: 'Matrices, vectors, and transformations',
        duration: '3 weeks',
        completed: false,
        topics: ['Matrices', 'Vector Spaces', 'Eigenvalues', 'Linear Transformations'],
        dueDate: new Date('2025-10-05')
      },
      {
        id: '7',
        title: 'Statistics',
        description: 'Probability and statistical analysis',
        duration: '3 weeks',
        completed: false,
        topics: ['Probability', 'Distributions', 'Hypothesis Testing', 'Regression'],
        dueDate: new Date('2025-11-15')
      }
    ]
  },
  {
    id: '3',
    name: 'Chemistry',
    color: 'bg-purple-500',
    progress: 45,
    chapters: [
      {
        id: '8',
        title: 'Organic Chemistry',
        description: 'Carbon compounds and reactions',
        duration: '5 weeks',
        completed: false,
        topics: ['Hydrocarbons', 'Functional Groups', 'Reactions', 'Mechanisms'],
        dueDate: new Date('2025-10-20')
      },
      {
        id: '9',
        title: 'Inorganic Chemistry',
        description: 'Periodic table and compounds',
        duration: '4 weeks',
        completed: false,
        topics: ['Periodic Trends', 'Bonding', 'Coordination Compounds', 'Acids and Bases'],
        dueDate: new Date('2025-11-30')
      }
    ]
  }
];

const ChapterCard: React.FC<{ chapter: Chapter; subjectColor: string }> = ({ chapter, subjectColor }) => {
  const isOverdue = chapter.dueDate && chapter.dueDate < new Date() && !chapter.completed;
  
  return (
    <Card className={`mb-4 ${isOverdue ? 'border-red-300 bg-red-50' : ''}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3">
            <div className="mt-1">
              {chapter.completed ? (
                <FiCheckCircle className="w-5 h-5 text-green-500" />
              ) : (
                <FiCircle className="w-5 h-5 text-gray-400" />
              )}
            </div>
            <div className="flex-1">
              <h3 className={`font-semibold ${chapter.completed ? 'text-gray-600 line-through' : 'text-gray-900'}`}>
                {chapter.title}
              </h3>
              <p className="text-sm text-gray-600 mt-1">{chapter.description}</p>
              <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                <span className="flex items-center">
                  <FiClock className="w-4 h-4 mr-1" />
                  {chapter.duration}
                </span>
                {chapter.dueDate && (
                  <span className={`flex items-center ${isOverdue ? 'text-red-600 font-medium' : ''}`}>
                    <FiCalendar className="w-4 h-4 mr-1" />
                    Due: {chapter.dueDate.toLocaleDateString()}
                  </span>
                )}
              </div>
              <div className="mt-3">
                <p className="text-sm font-medium text-gray-700 mb-2">Topics:</p>
                <div className="flex flex-wrap gap-2">
                  {chapter.topics.map((topic, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-xs rounded-full text-gray-700"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const SubjectSection: React.FC<{ subject: Subject }> = ({ subject }) => {
  const completedChapters = subject.chapters.filter(chapter => chapter.completed).length;
  const totalChapters = subject.chapters.length;

  return (
    <div className="mb-8">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`w-12 h-12 rounded-lg ${subject.color} flex items-center justify-center`}>
                <FiBook className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl">{subject.name}</CardTitle>
                <p className="text-sm text-gray-600">
                  {completedChapters} of {totalChapters} chapters completed
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">{subject.progress}%</div>
              <div className="text-sm text-gray-500">Complete</div>
            </div>
          </div>
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${subject.color}`}
                style={{ width: `${subject.progress}%` }}
              ></div>
            </div>
          </div>
        </CardHeader>
      </Card>
      
      <div className="mt-4">
        {subject.chapters.map((chapter) => (
          <ChapterCard
            key={chapter.id}
            chapter={chapter}
            subjectColor={subject.color}
          />
        ))}
      </div>
    </div>
  );
};

export default function SyllabusPage() {
  const totalChapters = dummySyllabusData.reduce((sum, subject) => sum + subject.chapters.length, 0);
  const completedChapters = dummySyllabusData.reduce(
    (sum, subject) => sum + subject.chapters.filter(chapter => chapter.completed).length,
    0
  );
  const overallProgress = Math.round((completedChapters / totalChapters) * 100);

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <Header />
        <div className="p-6">
          <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Syllabus</h1>
          <p className="text-gray-600">Track your learning journey across all subjects</p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">{overallProgress}%</div>
              <div className="text-sm text-gray-600">Overall Progress</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">{completedChapters}</div>
              <div className="text-sm text-gray-600">Chapters Completed</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">{totalChapters - completedChapters}</div>
              <div className="text-sm text-gray-600">Chapters Remaining</div>
            </CardContent>
          </Card>
        </div>

        {/* Subjects */}
        {dummySyllabusData.map((subject) => (
          <SubjectSection key={subject.id} subject={subject} />
        ))}
          </div>
        </div>
      </div>
    </div>
  );
}
