import { TimeOfDay } from '../types';

/**
 * Get the current time of day based on the hour
 */
export const getCurrentTimeOfDay = (): TimeOfDay => {
  const hour = new Date().getHours();
  if (hour < 12) return 'morning';
  if (hour < 18) return 'afternoon';
  return 'evening';
};

/**
 * Get greeting message based on time of day
 */
export const getGreeting = (timeOfDay: TimeOfDay): string => {
  const greetings = {
    morning: 'Good morning',
    afternoon: 'Good afternoon',
    evening: 'Good evening'
  };
  return greetings[timeOfDay];
};

/**
 * Get type-specific styling classes
 */
export const getTypeColor = (type: string): string => {
  const colors = {
    recipe: 'bg-orange-100 text-orange-600',
    restaurant: 'bg-blue-100 text-blue-600',
    ingredient: 'bg-green-100 text-green-600'
  };
  return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-600';
};

/**
 * Format mood intensity for display
 */
export const formatIntensity = (intensity: number): string => {
  if (intensity <= 3) return 'Low';
  if (intensity <= 7) return 'Medium';
  return 'High';
};

/**
 * Get mood color based on mood type
 */
export const getMoodColor = (mood: string): string => {
  const colors = {
    happy: 'text-yellow-600 bg-yellow-100',
    excited: 'text-green-600 bg-green-100',
    neutral: 'text-gray-600 bg-gray-100',
    sad: 'text-blue-600 bg-blue-100',
    stressed: 'text-red-600 bg-red-100',
    tired: 'text-purple-600 bg-purple-100'
  };
  return colors[mood as keyof typeof colors] || 'text-gray-600 bg-gray-100';
};

/**
 * Validate if all required mood data is provided
 */
export const isMoodDataComplete = (moodData: { mood: string; activity: string }): boolean => {
  return Boolean(moodData.mood && moodData.activity);
};

/**
 * Generate a random mood streak (for demo purposes)
 */
export const generateMoodStreak = (): number => {
  return Math.floor(Math.random() * 30) + 1;
};

/**
 * Format time display
 */
export const formatTime = (time: string): string => {
  return time;
};

/**
 * Check if user has dietary restrictions
 */
export const hasDietaryRestrictions = (dietary: string[]): boolean => {
  return dietary.length > 0;
};

/**
 * Check if user has allergies
 */
export const hasAllergies = (allergies: string[]): boolean => {
  return allergies.length > 0;
};

/**
 * Get activity emoji
 */
export const getActivityEmoji = (activity: string): string => {
  const emojis = {
    working: '💼',
    exercising: '🏃‍♂️',
    relaxing: '🧘‍♀️',
    socializing: '👥',
    studying: '📚',
    traveling: '✈️'
  };
  return emojis[activity as keyof typeof emojis] || '🔥';
};

/**
 * Debounce function for search/input
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};