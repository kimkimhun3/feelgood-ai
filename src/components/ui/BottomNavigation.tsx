import React from 'react';
import { Heart, Utensils, User } from 'lucide-react';
import { ScreenType } from '../../types';

interface BottomNavigationProps {
  currentScreen: ScreenType;
  onScreenChange: (screen: ScreenType) => void;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({ 
  currentScreen, 
  onScreenChange 
}) => {
  const navItems = [
    { screen: 'home' as ScreenType, icon: Heart, label: 'Mood' },
    { screen: 'suggestions' as ScreenType, icon: Utensils, label: 'Food' },
    { screen: 'profile' as ScreenType, icon: User, label: 'Profile' }
  ];

  return (
    <nav className="bg-white border-t border-green-200 p-4">
      <div className="flex justify-around">
        {navItems.map(({ screen, icon: Icon, label }) => (
          <button
            key={screen}
            onClick={() => onScreenChange(screen)}
            className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-colors ${
              currentScreen === screen 
                ? 'bg-green-100 text-green-600' 
                : 'text-gray-500 hover:text-green-600'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-xs font-medium">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};