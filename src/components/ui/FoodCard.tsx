import React, { useState } from 'react';
import { Star, Clock, Smile, Frown } from 'lucide-react';
import { FoodSuggestion } from '../../types';
import { getTypeColor } from '../../utils/helpers';

interface FoodCardProps {
  suggestion: FoodSuggestion;
  onFeedback?: (id: number, positive: boolean) => void;
}

export const FoodCard: React.FC<FoodCardProps> = ({ suggestion, onFeedback }) => {
  const [feedback, setFeedback] = useState<boolean | null>(null);

  const handleFeedback = (positive: boolean) => {
    setFeedback(positive);
    onFeedback?.(suggestion.id, positive);
  };

  const getActionButtonText = () => {
    switch (suggestion.type) {
      case 'recipe': return 'Get Recipe';
      case 'restaurant': return 'Get Directions';
      case 'ingredient': return 'Shop Now';
      default: return 'View Details';
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-green-100 transition-all hover:shadow-md">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-2xl">{suggestion.image}</span>
            <h3 className="text-lg font-semibold text-gray-800">{suggestion.name}</h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(suggestion.type)}`}>
              {suggestion.type}
            </span>
          </div>
          <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span>{suggestion.rating}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{suggestion.time}</span>
            </div>
            {suggestion.difficulty && (
              <span className="bg-gray-100 px-2 py-1 rounded text-xs">
                {suggestion.difficulty}
              </span>
            )}
            {suggestion.distance && (
              <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs">
                {suggestion.distance}
              </span>
            )}
            {suggestion.price && (
              <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs">
                {suggestion.price}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Mood & Nutrition Info */}
      <div className="space-y-3 mb-4">
        <div className="bg-green-50 p-3 rounded-lg">
          <h4 className="font-medium text-green-800 mb-1 flex items-center">
            🎯 <span className="ml-1">Mood Match</span>
          </h4>
          <p className="text-sm text-green-700">{suggestion.moodMatch}</p>
        </div>
        <div className="bg-blue-50 p-3 rounded-lg">
          <h4 className="font-medium text-blue-800 mb-1 flex items-center">
            🧠 <span className="ml-1">Nutrition Benefit</span>
          </h4>
          <p className="text-sm text-blue-700">{suggestion.nutritionBenefit}</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-3 mb-4">
        <button className="flex-1 bg-green-500 text-white py-2 rounded-lg font-medium hover:bg-green-600 transition-colors">
          {getActionButtonText()}
        </button>
        <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
          Save
        </button>
      </div>

      {/* Feedback */}
      <div className="border-t pt-4">
        <p className="text-sm text-gray-600 mb-2">Did this help improve your mood?</p>
        <div className="flex space-x-3">
          <button
            onClick={() => handleFeedback(true)}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
              feedback === true
                ? 'bg-green-100 text-green-600'
                : 'bg-gray-100 text-gray-600 hover:bg-green-50'
            }`}
          >
            <Smile className="w-4 h-4" />
            <span className="text-sm">Yes!</span>
          </button>
          <button
            onClick={() => handleFeedback(false)}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
              feedback === false
                ? 'bg-red-100 text-red-600'
                : 'bg-gray-100 text-gray-600 hover:bg-red-50'
            }`}
          >
            <Frown className="w-4 h-4" />
            <span className="text-sm">Not really</span>
          </button>
        </div>
      </div>
    </div>
  );
};