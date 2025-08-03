import React from 'react';
import { ChefHat, MapPin, ShoppingCart, Utensils } from 'lucide-react';
import { FoodType } from '../../types';

interface FilterTabsProps {
  selectedType: FoodType;
  onTypeChange: (type: FoodType) => void;
}

export const FilterTabs: React.FC<FilterTabsProps> = ({ selectedType, onTypeChange }) => {
  const getTypeIcon = (type: FoodType) => {
    switch (type) {
      case 'recipe': return <ChefHat className="w-5 h-5" />;
      case 'restaurant': return <MapPin className="w-5 h-5" />;
      case 'ingredient': return <ShoppingCart className="w-5 h-5" />;
      case 'all': return <Utensils className="w-5 h-5" />;
      default: return <Utensils className="w-5 h-5" />;
    }
  };

  const filterOptions: { type: FoodType; label: string }[] = [
    { type: 'all', label: 'All' },
    { type: 'recipe', label: 'Recipes' },
    { type: 'restaurant', label: 'Restaurants' },
    { type: 'ingredient', label: 'Ingredients' }
  ];

  return (
    <div className="flex space-x-2 overflow-x-auto pb-2">
      {filterOptions.map(({ type, label }) => (
        <button
          key={type}
          onClick={() => onTypeChange(type)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
            selectedType === type
              ? 'bg-green-500 text-white'
              : 'bg-white text-gray-600 hover:bg-green-50 border border-gray-200'
          }`}
        >
          {getTypeIcon(type)}
          <span className="font-medium">{label}</span>
        </button>
      ))}
    </div>
  );
};