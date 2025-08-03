import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/ui/Header';
import { BottomNavigation } from './components/ui/BottomNavigation';
import { HomeScreen } from './components/screens/HomeScreen';
import { SuggestionsScreen } from './components/screens/SuggestionsScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';
import { aiService } from './services/aiService';
import { useVoiceInput } from './hooks/useVoiceInput';

// Main App Content Component
const AppContent: React.FC = () => {
  const { 
    state, 
    setScreen, 
    updateMoodData, 
    setSuggestions, 
    updatePreferences,
    toggleListening 
  } = useApp();
  
  const { 
    isListening, 
    transcript, 
    startListening, 
    resetTranscript 
  } = useVoiceInput();

  // Handle voice input
  const handleVoiceInput = () => {
    if (isListening) {
      resetTranscript();
      toggleListening();
    } else {
      startListening();
      toggleListening();
    }
  };

  // Update mood with voice transcript when available
  React.useEffect(() => {
    if (transcript && !isListening) {
      updateMoodData({ mood: transcript });
      resetTranscript();
    }
  }, [transcript, isListening, updateMoodData, resetTranscript]);

  // Generate AI suggestions
  const handleGenerateSuggestions = async () => {
    try {
      const suggestions = await aiService.generateSuggestions(
        state.moodData, 
        state.userPreferences
      );
      setSuggestions(suggestions);
      setScreen('suggestions');
    } catch (error) {
      console.error('Error generating suggestions:', error);
      // Fallback to mock data
      import('./data/mockData').then(({ mockSuggestions }) => {
        setSuggestions(mockSuggestions);
        setScreen('suggestions');
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex flex-col max-w-md mx-auto">
      {/* Header */}
      <Header moodStreak={state.moodStreak} />

      {/* Main Content */}
      <main className="flex-1 p-4">
        {state.currentScreen === 'home' && (
          <HomeScreen
            moodData={state.moodData}
            onMoodChange={updateMoodData}
            isListening={state.isListening || isListening}
            onVoiceInput={handleVoiceInput}
            onGenerateSuggestions={handleGenerateSuggestions}
          />
        )}
        
        {state.currentScreen === 'suggestions' && (
          <SuggestionsScreen
            suggestions={state.suggestions}
            onBack={() => setScreen('home')}
          />
        )}

        {state.currentScreen === 'profile' && (
          <ProfileScreen
            preferences={state.userPreferences}
            onPreferencesChange={updatePreferences}
            moodStreak={state.moodStreak}
          />
        )}
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation
        currentScreen={state.currentScreen}
        onScreenChange={setScreen}
      />
    </div>
  );
};

// Main App Component with Provider
const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;