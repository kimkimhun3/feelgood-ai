import React from 'react';
import { MoodData } from '../../types';
import { MoodInput } from '../ui/MoodInput';
import { ActivitySelector } from '../ui/ActivitySelector';
import { getGreeting } from '../../utils/helpers';

interface HomeScreenProps {
  moodData: MoodData;
  onMoodChange: (data: Partial<MoodData>) => void;
  isListening: boolean;
  onVoiceInput: () => void;
  onGenerateSuggestions: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  moodData,
  onMoodChange,
  isListening,
  onVoiceInput,
  onGenerateSuggestions
}) => {
  const canGenerateSuggestions = moodData.mood && moodData.activity;

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {getGreeting(moodData.timeOfDay as any)}! 👋
        </h2>
        <p className="text-gray-600">How are you feeling? Let's find the perfect food for your mood.</p>
      </div>

      {/* Mood Input */}
      <MoodInput
        moodData={moodData}
        onMoodChange={onMoodChange}
        isListening={isListening}
        onVoiceInput={onVoiceInput}
      />

      {/* Activity & Context */}
      <ActivitySelector
        moodData={moodData}
        onMoodChange={onMoodChange}
      />

      {/* Generate Suggestions Button */}
      <button
        onClick={onGenerateSuggestions}
        disabled={!canGenerateSuggestions}
        className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-2xl font-semibold text-lg shadow-lg hover:from-green-600 hover:to-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
      >
        ✨ Find My Perfect Food Match ✨
      </button>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-4 text-center border border-green-100">
          <div className="text-2xl font-bold text-green-600">47</div>
          <div className="text-sm text-gray-600">Happy Meals</div>
        </div>
        <div className="bg-white rounded-xl p-4 text-center border border-green-100">
          <div className="text-2xl font-bold text-green-600">12</div>
          <div className="text-sm text-gray-600">New Recipes</div>
        </div>
      </div>

      {/* Helpful Tips */}
      {!canGenerateSuggestions && (
        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-200">
          <h4 className="font-medium text-blue-800 mb-2">💡 Tips for better suggestions</h4>
          <ul className="text-sm text-blue-700 space-y-1">
            {!moodData.mood && <li>• Describe your current mood or select an emoji</li>}
            {!moodData.activity && <li>• Let us know what you're currently doing</li>}
            <li>• The more details you share, the better our recommendations!</li>
          </ul>
        </div>
      )}
    </div>
  );
};