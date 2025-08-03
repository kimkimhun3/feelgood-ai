export interface MoodData {
  mood: string;
  intensity: number;
  activity: string;
  timeOfDay: string;
}

export interface FoodSuggestion {
  id: number;
  name: string;
  type: 'recipe' | 'restaurant' | 'ingredient';
  moodMatch: string;
  nutritionBenefit: string;
  image: string;
  rating: number;
  time: string;
  difficulty?: string;
  distance?: string;
  price?: string;
}

export interface UserPreferences {
  dietary: string[];
  allergies: string[];
  language: string;
}

export interface AppState {
  currentScreen: 'home' | 'suggestions' | 'profile';
  moodData: MoodData;
  suggestions: FoodSuggestion[];
  userPreferences: UserPreferences;
  moodStreak: number;
  isListening: boolean;
}

export type ScreenType = 'home' | 'suggestions' | 'profile';
export type FoodType = 'all' | 'recipe' | 'restaurant' | 'ingredient';
export type TabType = 'stats' | 'preferences' | 'settings';
export type TimeOfDay = 'morning' | 'afternoon' | 'evening';