import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { FoodSuggestion, FoodType } from '../../types';
import { FoodCard } from '../ui/FoodCard';
import { FilterTabs } from '../ui/FilterTabs';

interface SuggestionsScreenProps {
  suggestions: FoodSuggestion[];
  onBack: () => void;
}

export const SuggestionsScreen: React.FC<SuggestionsScreenProps> = ({
  suggestions,
  onBack
}) => {
  const [selectedType, setSelectedType] = useState<FoodType>('all');
  const [feedback, setFeedback] = useState<{[key: number]: boolean}>({});

  const filteredSuggestions = selectedType === 'all' 
    ? suggestions 
    : suggestions.filter(s => s.type === selectedType);

  const handleFeedback = (id: number, positive: boolean) => {
    setFeedback(prev => ({ ...prev, [id]: positive }));
  };

  return (
    <div className="space-y-6">
      {/* Header with Back Button */}
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="p-2 hover:bg-white rounded-lg transition-colors flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h2 className="text-xl font-bold text-gray-800">Your Food Matches</h2>
          <p className="text-sm text-gray-600">Based on your current mood and context</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <FilterTabs
        selectedType={selectedType}
        onTypeChange={setSelectedType}
      />

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          {filteredSuggestions.length} suggestion{filteredSuggestions.length !== 1 ? 's' : ''} found
        </p>
        {selectedType !== 'all' && (
          <button
            onClick={() => setSelectedType('all')}
            className="text-sm text-green-600 hover:text-green-700"
          >
            Show all
          </button>
        )}
      </div>

      {/* Suggestions List */}
      {filteredSuggestions.length > 0 ? (
        <div className="space-y-4">
          {filteredSuggestions.map((suggestion) => (
            <FoodCard
              key={suggestion.id}
              suggestion={suggestion}
              onFeedback={handleFeedback}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🍽️</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            No {selectedType !== 'all' ? selectedType + 's' : 'suggestions'} found
          </h3>
          <p className="text-gray-600 mb-4">
            Try adjusting your filters or go back to update your mood.
          </p>
          <button
            onClick={() => setSelectedType('all')}
            className="text-green-600 hover:text-green-700 font-medium"
          >
            Show all suggestions
          </button>
        </div>
      )}

      {/* Action Footer */}
      {filteredSuggestions.length > 0 && (
        <div className="bg-white rounded-2xl p-4 border border-green-100 sticky bottom-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-800">Love these suggestions?</p>
              <p className="text-xs text-gray-600">Save them to your favorites</p>
            </div>
            <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors">
              Save All
            </button>
          </div>
        </div>
      )}
    </div>
  );
};