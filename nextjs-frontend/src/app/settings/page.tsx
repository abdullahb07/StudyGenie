'use client';

import React, { useState } from 'react';
import { 
  FiUser, FiBell, FiLock, FiMoon, FiGlobe, FiDownload, 
  FiTrash2, FiSave, FiEye, FiEyeOff, FiMail, FiSmartphone 
} from 'react-icons/fi';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';

interface Settings {
  profile: {
    email: string;
    language: string;
    timezone: string;
  };
  notifications: {
    emailNotifications: boolean;
    pushNotifications: boolean;
    studyReminders: boolean;
    achievementAlerts: boolean;
    weeklyReports: boolean;
  };
  privacy: {
    profileVisibility: 'public' | 'private';
    showProgress: boolean;
    showAchievements: boolean;
  };
  study: {
    defaultStudyDuration: number;
    breakReminders: boolean;
    focusMode: boolean;
    darkMode: boolean;
    autoSaveNotes: boolean;
  };
  security: {
    twoFactorAuth: boolean;
    loginAlerts: boolean;
  };
}

const defaultSettings: Settings = {
  profile: {
    email: 'john.student@email.com',
    language: 'English',
    timezone: 'America/New_York'
  },
  notifications: {
    emailNotifications: true,
    pushNotifications: true,
    studyReminders: true,
    achievementAlerts: true,
    weeklyReports: false
  },
  privacy: {
    profileVisibility: 'public',
    showProgress: true,
    showAchievements: true
  },
  study: {
    defaultStudyDuration: 60,
    breakReminders: true,
    focusMode: false,
    darkMode: false,
    autoSaveNotes: true
  },
  security: {
    twoFactorAuth: false,
    loginAlerts: true
  }
};

const ToggleSwitch: React.FC<{ enabled: boolean; onChange: (enabled: boolean) => void; disabled?: boolean }> = ({ 
  enabled, 
  onChange, 
  disabled = false 
}) => {
  return (
    <button
      onClick={() => !disabled && onChange(!enabled)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        enabled ? 'bg-primary-600' : 'bg-gray-200'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      disabled={disabled}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          enabled ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
};

const SettingRow: React.FC<{
  icon: React.ElementType;
  title: string;
  description: string;
  children: React.ReactNode;
}> = ({ icon: Icon, title, description, children }) => {
  return (
    <div className="flex items-center justify-between py-4 border-b border-gray-100 last:border-b-0">
      <div className="flex items-start space-x-3">
        <Icon className="w-5 h-5 text-gray-500 mt-0.5" />
        <div>
          <h3 className="font-medium text-gray-900">{title}</h3>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
      </div>
      <div className="ml-4">
        {children}
      </div>
    </div>
  );
};

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const updateSetting = (category: keyof Settings, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }));
  };

  const saveSettings = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    // Show success message (could be implemented with a toast)
  };

  const exportData = () => {
    const dataStr = JSON.stringify(settings, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'studygenie-settings.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <Header />
        <div className="p-6">
          <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
          <p className="text-gray-600">Customize your StudyGenie experience</p>
        </div>

        <div className="space-y-6">
          {/* Profile Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FiUser className="w-5 h-5 mr-2" />
                Profile Settings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <SettingRow
                  icon={FiMail}
                  title="Email Address"
                  description="Your account email address"
                >
                  <input
                    type="email"
                    value={settings.profile.email}
                    onChange={(e) => updateSetting('profile', 'email', e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm w-64"
                  />
                </SettingRow>

                <SettingRow
                  icon={FiGlobe}
                  title="Language"
                  description="Choose your preferred language"
                >
                  <select
                    value={settings.profile.language}
                    onChange={(e) => updateSetting('profile', 'language', e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm w-64"
                  >
                    <option value="English">English</option>
                    <option value="Spanish">Español</option>
                    <option value="French">Français</option>
                    <option value="German">Deutsch</option>
                  </select>
                </SettingRow>

                <SettingRow
                  icon={FiGlobe}
                  title="Timezone"
                  description="Your local timezone"
                >
                  <select
                    value={settings.profile.timezone}
                    onChange={(e) => updateSetting('profile', 'timezone', e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm w-64"
                  >
                    <option value="America/New_York">Eastern Time</option>
                    <option value="America/Chicago">Central Time</option>
                    <option value="America/Denver">Mountain Time</option>
                    <option value="America/Los_Angeles">Pacific Time</option>
                    <option value="Europe/London">GMT</option>
                  </select>
                </SettingRow>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FiBell className="w-5 h-5 mr-2" />
                Notifications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <SettingRow
                  icon={FiMail}
                  title="Email Notifications"
                  description="Receive notifications via email"
                >
                  <ToggleSwitch
                    enabled={settings.notifications.emailNotifications}
                    onChange={(value) => updateSetting('notifications', 'emailNotifications', value)}
                  />
                </SettingRow>

                <SettingRow
                  icon={FiSmartphone}
                  title="Push Notifications"
                  description="Receive push notifications on your device"
                >
                  <ToggleSwitch
                    enabled={settings.notifications.pushNotifications}
                    onChange={(value) => updateSetting('notifications', 'pushNotifications', value)}
                  />
                </SettingRow>

                <SettingRow
                  icon={FiBell}
                  title="Study Reminders"
                  description="Get reminded when it's time to study"
                >
                  <ToggleSwitch
                    enabled={settings.notifications.studyReminders}
                    onChange={(value) => updateSetting('notifications', 'studyReminders', value)}
                  />
                </SettingRow>

                <SettingRow
                  icon={FiBell}
                  title="Achievement Alerts"
                  description="Get notified when you unlock achievements"
                >
                  <ToggleSwitch
                    enabled={settings.notifications.achievementAlerts}
                    onChange={(value) => updateSetting('notifications', 'achievementAlerts', value)}
                  />
                </SettingRow>

                <SettingRow
                  icon={FiBell}
                  title="Weekly Reports"
                  description="Receive weekly study progress reports"
                >
                  <ToggleSwitch
                    enabled={settings.notifications.weeklyReports}
                    onChange={(value) => updateSetting('notifications', 'weeklyReports', value)}
                  />
                </SettingRow>
              </div>
            </CardContent>
          </Card>

          {/* Study Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FiUser className="w-5 h-5 mr-2" />
                Study Preferences
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <SettingRow
                  icon={FiUser}
                  title="Default Study Duration"
                  description="Default session length in minutes"
                >
                  <input
                    type="number"
                    min="15"
                    max="240"
                    step="15"
                    value={settings.study.defaultStudyDuration}
                    onChange={(e) => updateSetting('study', 'defaultStudyDuration', parseInt(e.target.value))}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm w-20"
                  />
                </SettingRow>

                <SettingRow
                  icon={FiBell}
                  title="Break Reminders"
                  description="Get reminded to take breaks during long study sessions"
                >
                  <ToggleSwitch
                    enabled={settings.study.breakReminders}
                    onChange={(value) => updateSetting('study', 'breakReminders', value)}
                  />
                </SettingRow>

                <SettingRow
                  icon={FiUser}
                  title="Focus Mode"
                  description="Hide distracting elements during study sessions"
                >
                  <ToggleSwitch
                    enabled={settings.study.focusMode}
                    onChange={(value) => updateSetting('study', 'focusMode', value)}
                  />
                </SettingRow>

                <SettingRow
                  icon={FiMoon}
                  title="Dark Mode"
                  description="Use dark theme for better eye comfort"
                >
                  <ToggleSwitch
                    enabled={settings.study.darkMode}
                    onChange={(value) => updateSetting('study', 'darkMode', value)}
                  />
                </SettingRow>

                <SettingRow
                  icon={FiSave}
                  title="Auto-save Notes"
                  description="Automatically save your notes as you type"
                >
                  <ToggleSwitch
                    enabled={settings.study.autoSaveNotes}
                    onChange={(value) => updateSetting('study', 'autoSaveNotes', value)}
                  />
                </SettingRow>
              </div>
            </CardContent>
          </Card>

          {/* Privacy Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FiEye className="w-5 h-5 mr-2" />
                Privacy Settings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <SettingRow
                  icon={FiUser}
                  title="Profile Visibility"
                  description="Control who can see your profile"
                >
                  <select
                    value={settings.privacy.profileVisibility}
                    onChange={(e) => updateSetting('privacy', 'profileVisibility', e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm w-32"
                  >
                    <option value="public">Public</option>
                    <option value="private">Private</option>
                  </select>
                </SettingRow>

                <SettingRow
                  icon={FiEye}
                  title="Show Progress"
                  description="Display your study progress publicly"
                >
                  <ToggleSwitch
                    enabled={settings.privacy.showProgress}
                    onChange={(value) => updateSetting('privacy', 'showProgress', value)}
                  />
                </SettingRow>

                <SettingRow
                  icon={FiEye}
                  title="Show Achievements"
                  description="Display your achievements publicly"
                >
                  <ToggleSwitch
                    enabled={settings.privacy.showAchievements}
                    onChange={(value) => updateSetting('privacy', 'showAchievements', value)}
                  />
                </SettingRow>
              </div>
            </CardContent>
          </Card>

          {/* Security Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FiLock className="w-5 h-5 mr-2" />
                Security
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <SettingRow
                  icon={FiLock}
                  title="Two-Factor Authentication"
                  description="Add an extra layer of security to your account"
                >
                  <ToggleSwitch
                    enabled={settings.security.twoFactorAuth}
                    onChange={(value) => updateSetting('security', 'twoFactorAuth', value)}
                  />
                </SettingRow>

                <SettingRow
                  icon={FiBell}
                  title="Login Alerts"
                  description="Get notified of new login attempts"
                >
                  <ToggleSwitch
                    enabled={settings.security.loginAlerts}
                    onChange={(value) => updateSetting('security', 'loginAlerts', value)}
                  />
                </SettingRow>

                <SettingRow
                  icon={FiLock}
                  title="Change Password"
                  description="Update your account password"
                >
                  <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">
                    Change Password
                  </button>
                </SettingRow>
              </div>
            </CardContent>
          </Card>

          {/* Data Management */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FiDownload className="w-5 h-5 mr-2" />
                Data Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <SettingRow
                  icon={FiDownload}
                  title="Export Data"
                  description="Download all your data in JSON format"
                >
                  <button
                    onClick={exportData}
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-sm"
                  >
                    Export Data
                  </button>
                </SettingRow>

                <SettingRow
                  icon={FiTrash2}
                  title="Delete Account"
                  description="Permanently delete your account and all data"
                >
                  <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm">
                    Delete Account
                  </button>
                </SettingRow>
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end">
            <button
              onClick={saveSettings}
              disabled={isLoading}
              className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 flex items-center space-x-2"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <FiSave className="w-4 h-4" />
              )}
              <span>{isLoading ? 'Saving...' : 'Save Settings'}</span>
            </button>
          </div>
        </div>
          </div>
        </div>
      </div>
    </div>
  );
}
