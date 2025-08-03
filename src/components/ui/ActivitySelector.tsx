import React from 'react';
import { Coffee, Utensils, Moon } from 'lucide-react';
import { MoodData, TimeOfDay } from '../../types';
import { activities } from '../../data/mockData';

interface ActivitySelectorProps {
  moodData: MoodData;
  onMoodChange: (data: Partial<MoodData>) => void;
}

export const ActivitySelector: React.FC<ActivitySelectorProps> = ({
  moodData,
  onMoodChange
}) => {
  const timeOfDayIcons = {
    morning: <Coffee className="w-5 h-5" />,
    afternoon: <Utensils className="w-5 h-5" />,
    evening: <Moon className="w-5 h-5" />
  };

  const handleActivityChange = (activity: string) => {
    onMoodChange({ activity });
  };

  const handleTimeOfDayChange = (timeOfDay: TimeOfDay) => {
    onMoodChange({ timeOfDay });
  };

  const handleIntensityChange = (intensity: number) => {
    onMoodChange({ intensity });
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-green-100">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">What are you up to?</h3>
      
      <div className="space-y-4">
        {/* Activity Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Current Activity</label>
          <div className="flex flex-wrap gap-2">
            {activities.map((activity) => (
              <button
                key={activity}
                onClick={() => handleActivityChange(activity)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  moodData.activity === activity
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-green-100'
                }`}
              >
                {activity}
              </button>
            ))}
          </div>
        </div>

        {/* Time of Day */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Time of Day</label>
          <div className="flex space-x-2">
            {(['morning', 'afternoon', 'evening'] as TimeOfDay[]).map((time) => (
              <button
                key={time}
                onClick={() => handleTimeOfDayChange(time)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  moodData.timeOfDay === time
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-green-100'
                }`}
              >
                {timeOfDayIcons[time]}
                <span className="text-sm font-medium capitalize">{time}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Mood Intensity */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Intensity Level: {moodData.intensity}/10
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={moodData.intensity}
            onChange={(e) => handleIntensityChange(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, #10b981 0%, #10b981 ${moodData.intensity * 10}%, #e5e7eb ${moodData.intensity * 10}%, #e5e7eb 100%)`
            }}
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Low</span>
            <span>Medium</span>
            <span>High</span>
          </div>
        </div>
      </div>
    </div>
  );
};