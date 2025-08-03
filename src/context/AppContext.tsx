import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AppState, MoodData, FoodSuggestion, UserPreferences, ScreenType } from '../types';

// Initial state
const initialState: AppState = {
  currentScreen: 'home',
  moodData: {
    mood: '',
    intensity: 5,
    activity: '',
    timeOfDay: new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'
  },
  suggestions: [],
  userPreferences: {
    dietary: [],
    allergies: [],
    language: 'en'
  },
  moodStreak: 7,
  isListening: false
};

// Action types
type AppAction =
  | { type: 'SET_SCREEN'; payload: ScreenType }
  | { type: 'SET_MOOD_DATA'; payload: Partial<MoodData> }
  | { type: 'SET_SUGGESTIONS'; payload: FoodSuggestion[] }
  | { type: 'SET_USER_PREFERENCES'; payload: Partial<UserPreferences> }
  | { type: 'SET_IS_LISTENING'; payload: boolean }
  | { type: 'UPDATE_MOOD_STREAK'; payload: number };

// Reducer
const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_SCREEN':
      return { ...state, currentScreen: action.payload };
    case 'SET_MOOD_DATA':
      return { ...state, moodData: { ...state.moodData, ...action.payload } };
    case 'SET_SUGGESTIONS':
      return { ...state, suggestions: action.payload };
    case 'SET_USER_PREFERENCES':
      return { ...state, userPreferences: { ...state.userPreferences, ...action.payload } };
    case 'SET_IS_LISTENING':
      return { ...state, isListening: action.payload };
    case 'UPDATE_MOOD_STREAK':
      return { ...state, moodStreak: action.payload };
    default:
      return state;
  }
};

// Context
interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  // Helper functions
  setScreen: (screen: ScreenType) => void;
  updateMoodData: (data: Partial<MoodData>) => void;
  setSuggestions: (suggestions: FoodSuggestion[]) => void;
  updatePreferences: (preferences: Partial<UserPreferences>) => void;
  toggleListening: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider component
export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Helper functions
  const setScreen = (screen: ScreenType) => {
    dispatch({ type: 'SET_SCREEN', payload: screen });
  };

  const updateMoodData = (data: Partial<MoodData>) => {
    dispatch({ type: 'SET_MOOD_DATA', payload: data });
  };

  const setSuggestions = (suggestions: FoodSuggestion[]) => {
    dispatch({ type: 'SET_SUGGESTIONS', payload: suggestions });
  };

  const updatePreferences = (preferences: Partial<UserPreferences>) => {
    dispatch({ type: 'SET_USER_PREFERENCES', payload: preferences });
  };

  const toggleListening = () => {
    dispatch({ type: 'SET_IS_LISTENING', payload: !state.isListening });
  };

  const value: AppContextType = {
    state,
    dispatch,
    setScreen,
    updateMoodData,
    setSuggestions,
    updatePreferences,
    toggleListening
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook to use the context
export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};