import React from 'react';
import { Heart, TrendingUp } from 'lucide-react';

interface HeaderProps {
  moodStreak: number;
}

export const Header: React.FC<HeaderProps> = ({ moodStreak }) => {
  return (
    <header className="bg-white/80 backdrop-blur-sm border-b border-green-200 p-4 sticky top-0 z-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
            <Heart className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-gray-800">FeelGood Food AI</h1>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 bg-green-100 px-2 py-1 rounded-full">
            <TrendingUp className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-green-700">{moodStreak} day streak</span>
          </div>
        </div>
      </div>
    </header>
  );
};