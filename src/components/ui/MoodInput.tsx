import React, { useState } from 'react';
import { Mic, Send } from 'lucide-react';
import { MoodData } from '../../types';
import { moodEmojis } from '../../data/mockData';

interface MoodInputProps {
  moodData: MoodData;
  onMoodChange: (data: Partial<MoodData>) => void;
  isListening: boolean;
  onVoiceInput: () => void;
}

export const MoodInput: React.FC<MoodInputProps> = ({
  moodData,
  onMoodChange,
  isListening,
  onVoiceInput
}) => {
  const [textInput, setTextInput] = useState('');

  const handleTextSubmit = () => {
    if (textInput.trim()) {
      onMoodChange({ mood: textInput.trim() });
      setTextInput('');
    }
  };

  const handleMoodSelect = (mood: string) => {
    onMoodChange({ mood });
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-green-100">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Tell me about your mood</h3>
      
      {/* Quick Mood Selection */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        {moodEmojis.map((item) => (
          <button
            key={item.mood}
            onClick={() => handleMoodSelect(item.mood)}
            className={`p-3 rounded-xl border-2 transition-all ${
              moodData.mood === item.mood 
                ? 'border-green-400 bg-green-50' 
                : 'border-gray-200 hover:border-green-300'
            }`}
          >
            <div className="text-2xl mb-1">{item.emoji}</div>
            <div className="text-xs font-medium text-gray-600 capitalize">{item.mood}</div>
          </button>
        ))}
      </div>

      {/* Text/Voice Input */}
      <div className="relative">
        <textarea
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          placeholder="Describe how you're feeling... (e.g., 'tired after work', 'excited about weekend')"
          className="w-full p-4 border border-gray-200 rounded-xl resize-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
          rows={3}
        />
        <div className="flex justify-between items-center mt-3">
          <button
            onClick={onVoiceInput}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
              isListening 
                ? 'bg-red-100 text-red-600 animate-pulse' 
                : 'bg-green-100 text-green-600 hover:bg-green-200'
            }`}
          >
            <Mic className="w-4 h-4" />
            <span className="text-sm font-medium">
              {isListening ? 'Listening...' : 'Voice Input'}
            </span>
          </button>
          <button
            onClick={handleTextSubmit}
            disabled={!textInput.trim()}
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
            <span className="text-sm font-medium">Update</span>
          </button>
        </div>
      </div>

      {/* Current Mood Display */}
      {moodData.mood && (
        <div className="mt-4 p-3 bg-green-50 rounded-lg">
          <p className="text-sm text-green-700">
            <span className="font-medium">Current mood:</span> {moodData.mood}
          </p>
        </div>
      )}
    </div>
  );
};