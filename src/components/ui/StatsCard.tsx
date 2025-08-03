import React from 'react';
import { Star } from 'lucide-react';
import { happyFoods, moodTrends } from '../../data/mockData';

interface StatsCardProps {
  moodStreak: number;
}

export const StatsCard: React.FC<StatsCardProps> = ({ moodStreak }) => {
  return (
    <div className="space-y-4">
      {/* Happy Foods */}
      <div className="bg-white rounded-2xl p-6 border border-green-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Your Happy Foods</h3>
        <div className="space-y-3">
          {happyFoods.map((food, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="font-medium text-gray-800">{food}</span>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="text-sm text-gray-600">4.{8-index}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mood Trends */}
      <div className="bg-white rounded-2xl p-6 border border-green-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Mood Trends</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Most Happy Day</span>
            <span className="font-medium text-green-600">{moodTrends.mostHappyDay}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Favorite Time</span>
            <span className="font-medium text-green-600">{moodTrends.favoriteTime}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Stress Relief Food</span>
            <span className="font-medium text-green-600">{moodTrends.stressReliefFood}</span>
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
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
    </div>
  );
};