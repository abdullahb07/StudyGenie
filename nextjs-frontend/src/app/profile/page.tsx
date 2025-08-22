'use client';

import React, { useState } from 'react';
import { FiUser, FiMail, FiCalendar, FiMapPin, FiEdit3, FiCamera, FiBook, FiAward, FiTrendingUp, FiSave, FiX } from 'react-icons/fi';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  joinDate: Date;
  location: string;
  bio: string;
  studyPreferences: {
    subjects: string[];
    studyTime: 'morning' | 'afternoon' | 'evening' | 'night';
    goals: string[];
  };
  stats: {
    level: number;
    xp: number;
    nextLevelXP: number;
    totalStudyHours: number;
    completedChapters: number;
    averageScore: number;
    currentStreak: number;
    longestStreak: number;
  };
}

const dummyUserProfile: UserProfile = {
  id: '1',
  name: 'John Student',
  email: 'john.student@email.com',
  joinDate: new Date('2025-07-15'),
  location: 'New York, USA',
  bio: 'Passionate physics student working towards my degree. Love exploring the mysteries of the universe through science and mathematics.',
  studyPreferences: {
    subjects: ['Physics', 'Mathematics', 'Chemistry'],
    studyTime: 'evening',
    goals: ['Master Quantum Physics', 'Complete Calculus III', 'Improve Problem Solving']
  },
  stats: {
    level: 5,
    xp: 1250,
    nextLevelXP: 1500,
    totalStudyHours: 45.5,
    completedChapters: 12,
    averageScore: 87,
    currentStreak: 7,
    longestStreak: 14
  }
};

interface EditableField {
  field: keyof Pick<UserProfile, 'name' | 'location' | 'bio'>;
  value: string;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState(dummyUserProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [editingField, setEditingField] = useState<EditableField | null>(null);
  const [tempValue, setTempValue] = useState('');

  const startEditing = (field: keyof Pick<UserProfile, 'name' | 'location' | 'bio'>) => {
    setEditingField({ field, value: profile[field].toString() });
    setTempValue(profile[field].toString());
    setIsEditing(true);
  };

  const saveEdit = () => {
    if (editingField) {
      setProfile(prev => ({
        ...prev,
        [editingField.field]: tempValue
      }));
    }
    setIsEditing(false);
    setEditingField(null);
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setEditingField(null);
    setTempValue('');
  };

  const progressToNextLevel = (profile.stats.xp / profile.stats.nextLevelXP) * 100;

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <Header />
        <div className="p-6">
          <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Profile</h1>
          <p className="text-gray-600">Manage your account and track your learning journey</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Info Card */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="relative inline-block mb-4">
                  <div className="w-24 h-24 rounded-full bg-primary-100 flex items-center justify-center mx-auto">
                    <span className="text-3xl font-bold text-primary-600">
                      {profile.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center hover:bg-primary-700">
                    <FiCamera className="w-4 h-4" />
                  </button>
                </div>

                {/* Name */}
                <div className="mb-4">
                  {isEditing && editingField?.field === 'name' ? (
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={tempValue}
                        onChange={(e) => setTempValue(e.target.value)}
                        className="flex-1 px-3 py-1 border border-gray-300 rounded text-center"
                      />
                      <button onClick={saveEdit} className="text-green-600 hover:text-green-700">
                        <FiSave className="w-4 h-4" />
                      </button>
                      <button onClick={cancelEdit} className="text-red-600 hover:text-red-700">
                        <FiX className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center space-x-2">
                      <h2 className="text-xl font-bold text-gray-900">{profile.name}</h2>
                      <button
                        onClick={() => startEditing('name')}
                        className="text-gray-500 hover:text-primary-600"
                      >
                        <FiEdit3 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-center justify-center space-x-2">
                    <FiMail className="w-4 h-4" />
                    <span>{profile.email}</span>
                  </div>
                  
                  {/* Location */}
                  <div className="flex items-center justify-center space-x-2">
                    <FiMapPin className="w-4 h-4" />
                    {isEditing && editingField?.field === 'location' ? (
                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={tempValue}
                          onChange={(e) => setTempValue(e.target.value)}
                          className="flex-1 px-2 py-1 border border-gray-300 rounded text-xs"
                        />
                        <button onClick={saveEdit} className="text-green-600 hover:text-green-700">
                          <FiSave className="w-3 h-3" />
                        </button>
                        <button onClick={cancelEdit} className="text-red-600 hover:text-red-700">
                          <FiX className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <span>{profile.location}</span>
                        <button
                          onClick={() => startEditing('location')}
                          className="text-gray-400 hover:text-primary-600"
                        >
                          <FiEdit3 className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-center space-x-2">
                    <FiCalendar className="w-4 h-4" />
                    <span>Joined {profile.joinDate.toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Level Progress */}
                <div className="mt-6 p-4 bg-primary-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Level {profile.stats.level}</span>
                    <span className="text-sm text-gray-600">{profile.stats.xp}/{profile.stats.nextLevelXP} XP</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full"
                      style={{ width: `${progressToNextLevel}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-500 mt-1 text-center">
                    {profile.stats.nextLevelXP - profile.stats.xp} XP to next level
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center text-sm text-gray-600">
                      <FiTrendingUp className="w-4 h-4 mr-2" />
                      Current Streak
                    </span>
                    <span className="font-semibold text-primary-600">{profile.stats.currentStreak} days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center text-sm text-gray-600">
                      <FiAward className="w-4 h-4 mr-2" />
                      Longest Streak
                    </span>
                    <span className="font-semibold">{profile.stats.longestStreak} days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center text-sm text-gray-600">
                      <FiBook className="w-4 h-4 mr-2" />
                      Study Hours
                    </span>
                    <span className="font-semibold">{profile.stats.totalStudyHours}h</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Bio Section */}
            <Card>
              <CardHeader>
                <CardTitle>About Me</CardTitle>
              </CardHeader>
              <CardContent>
                {isEditing && editingField?.field === 'bio' ? (
                  <div>
                    <textarea
                      value={tempValue}
                      onChange={(e) => setTempValue(e.target.value)}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg resize-none"
                      placeholder="Tell us about yourself..."
                    />
                    <div className="flex justify-end space-x-2 mt-3">
                      <button
                        onClick={saveEdit}
                        className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center space-x-1"
                      >
                        <FiSave className="w-4 h-4" />
                        <span>Save</span>
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 flex items-center space-x-1"
                      >
                        <FiX className="w-4 h-4" />
                        <span>Cancel</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-start justify-between">
                      <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
                      <button
                        onClick={() => startEditing('bio')}
                        className="text-gray-500 hover:text-primary-600 ml-4"
                      >
                        <FiEdit3 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Study Preferences */}
            <Card>
              <CardHeader>
                <CardTitle>Study Preferences</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Favorite Subjects</h4>
                    <div className="flex flex-wrap gap-2">
                      {profile.studyPreferences.subjects.map((subject, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Preferred Study Time</h4>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm capitalize">
                      {profile.studyPreferences.studyTime}
                    </span>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Learning Goals</h4>
                    <ul className="space-y-1">
                      {profile.studyPreferences.goals.map((goal, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-center">
                          <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                          {goal}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Detailed Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-1">{profile.stats.averageScore}%</div>
                    <div className="text-sm text-gray-600">Average Quiz Score</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">{profile.stats.completedChapters}</div>
                    <div className="text-sm text-gray-600">Chapters Completed</div>
                  </div>
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="font-medium text-gray-900 mb-4">Study Activity</h4>
                  <div className="grid grid-cols-7 gap-1">
                    {/* Activity Calendar Placeholder */}
                    {Array.from({ length: 35 }, (_, i) => (
                      <div
                        key={i}
                        className={`w-8 h-8 rounded ${
                          Math.random() > 0.6
                            ? Math.random() > 0.8
                              ? 'bg-primary-600'
                              : 'bg-primary-300'
                            : 'bg-gray-100'
                        }`}
                        title={`Day ${i + 1}`}
                      ></div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                    <span>Less</span>
                    <div className="flex space-x-1">
                      <div className="w-3 h-3 bg-gray-100 rounded"></div>
                      <div className="w-3 h-3 bg-primary-200 rounded"></div>
                      <div className="w-3 h-3 bg-primary-400 rounded"></div>
                      <div className="w-3 h-3 bg-primary-600 rounded"></div>
                    </div>
                    <span>More</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
          </div>
        </div>
      </div>
    </div>
  );
}
