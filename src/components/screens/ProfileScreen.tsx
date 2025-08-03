import React, { useState } from 'react';
import { User } from 'lucide-react';
import { UserPreferences, TabType } from '../../types';
import { StatsCard } from '../ui/StatsCard';
import { PreferenceSelector } from '../ui/PreferenceSelector';

interface ProfileScreenProps {
  preferences: UserPreferences;
  onPreferencesChange: (preferences: Partial<UserPreferences>) => void;
  moodStreak: number;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  preferences,
  onPreferencesChange,
  moodStreak
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('stats');

  const tabs: { tab: TabType; label: string }[] = [
    { tab: 'stats', label: 'Stats' },
    { tab: 'preferences', label: 'Preferences' },
    { tab: 'settings', label: 'Settings' }
  ];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-6 text-white">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
            <User className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-xl font-bold">Your FeelGood Journey</h2>
            <p className="text-green-100">Keep making healthy mood choices!</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/10 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold">{moodStreak}</div>
            <div className="text-sm text-green-100">Day Streak</div>
          </div>
          <div className="bg-white/10 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold">89%</div>
            <div className="text-sm text-green-100">Mood Score</div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-2">
        {tabs.map(({ tab, label }) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
              activeTab === tab
                ? 'bg-green-500 text-white'
                : 'bg-white text-gray-600 hover:bg-green-50 border border-gray-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'stats' && (
        <StatsCard moodStreak={moodStreak} />
      )}

      {activeTab === 'preferences' && (
        <PreferenceSelector
          preferences={preferences}
          onPreferencesChange={onPreferencesChange}
        />
      )}

      {activeTab === 'settings' && (
        <SettingsContent />
      )}
    </div>
  );
};

// Settings Content Component
const SettingsContent: React.FC = () => {
  return (
    <div className="space-y-4">
      {/* Notifications */}
      <div className="bg-white rounded-2xl p-6 border border-green-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Notifications</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-gray-800">Meal Reminders</div>
              <div className="text-sm text-gray-600">Get notified when it's time to eat</div>
            </div>
            <input type="checkbox" className="toggle" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-gray-800">Mood Check-ins</div>
              <div className="text-sm text-gray-600">Daily mood tracking reminders</div>
            </div>
            <input type="checkbox" className="toggle" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-gray-800">Recipe Suggestions</div>
              <div className="text-sm text-gray-600">Weekly personalized recipes</div>
            </div>
            <input type="checkbox" className="toggle" />
          </div>
        </div>
      </div>

      {/* Data & Privacy */}
      <div className="bg-white rounded-2xl p-6 border border-green-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Data & Privacy</h3>
        <div className="space-y-3">
          <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg transition-colors">
            <div className="font-medium text-gray-800">Export My Data</div>
            <div className="text-sm text-gray-600">Download your mood and food history</div>
          </button>
          <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg transition-colors">
            <div className="font-medium text-gray-800">Privacy Policy</div>
            <div className="text-sm text-gray-600">How we protect your information</div>
          </button>
          <button className="w-full text-left p-3 hover:bg-red-50 rounded-lg transition-colors text-red-600">
            <div className="font-medium">Delete Account</div>
            <div className="text-sm">Permanently remove all your data</div>
          </button>
        </div>
      </div>

      {/* About */}
      <div className="bg-white rounded-2xl p-6 border border-green-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">About</h3>
        <div className="space-y-2 text-sm text-gray-600">
          <div>Version 1.0.0</div>
          <div>© 2025 FeelGood Food AI</div>
          <div className="pt-2">
            <button className="text-green-600 hover:text-green-700">Contact Support</button>
          </div>
        </div>
      </div>
    </div>
  );
};