import React from 'react';
import { UserPreferences } from '../../types';
import { dietaryOptions, allergyOptions } from '../../data/mockData';

interface PreferenceSelectorProps {
  preferences: UserPreferences;
  onPreferencesChange: (preferences: Partial<UserPreferences>) => void;
}

export const PreferenceSelector: React.FC<PreferenceSelectorProps> = ({
  preferences,
  onPreferencesChange
}) => {
  const toggleDietary = (option: string) => {
    const newDietary = preferences.dietary.includes(option)
      ? preferences.dietary.filter(d => d !== option)
      : [...preferences.dietary, option];
    
    onPreferencesChange({ dietary: newDietary });
  };

  const toggleAllergy = (option: string) => {
    const newAllergies = preferences.allergies.includes(option)
      ? preferences.allergies.filter(a => a !== option)
      : [...preferences.allergies, option];
    
    onPreferencesChange({ allergies: newAllergies });
  };

  const handleLanguageChange = (language: string) => {
    onPreferencesChange({ language });
  };

  return (
    <div className="space-y-4">
      {/* Dietary Preferences */}
      <div className="bg-white rounded-2xl p-6 border border-green-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Dietary Preferences</h3>
        <div className="grid grid-cols-2 gap-3">
          {dietaryOptions.map((option) => (
            <button
              key={option}
              onClick={() => toggleDietary(option)}
              className={`p-3 rounded-lg border-2 transition-colors ${
                preferences.dietary.includes(option)
                  ? 'border-green-400 bg-green-50 text-green-700'
                  : 'border-gray-200 hover:border-green-300 text-gray-600'
              }`}
            >
              <span className="text-sm font-medium">{option}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Allergies & Restrictions */}
      <div className="bg-white rounded-2xl p-6 border border-green-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Allergies & Restrictions</h3>
        <div className="grid grid-cols-2 gap-3">
          {allergyOptions.map((option) => (
            <button
              key={option}
              onClick={() => toggleAllergy(option)}
              className={`p-3 rounded-lg border-2 transition-colors ${
                preferences.allergies.includes(option)
                  ? 'border-red-400 bg-red-50 text-red-700'
                  : 'border-gray-200 hover:border-red-300 text-gray-600'
              }`}
            >
              <span className="text-sm font-medium">{option}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Language Selection */}
      <div className="bg-white rounded-2xl p-6 border border-green-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Language</h3>
        <select
          value={preferences.language}
          onChange={(e) => handleLanguageChange(e.target.value)}
          className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent"
        >
          <option value="en">English</option>
          <option value="es">Español</option>
          <option value="fr">Français</option>
          <option value="de">Deutsch</option>
          <option value="ja">日本語</option>
          <option value="zh">中文</option>
        </select>
      </div>
    </div>
  );
};