import { MoodData, FoodSuggestion, UserPreferences } from '../types';
import { mockSuggestions } from '../data/mockData';

/**
 * AI Service for generating food suggestions based on mood and preferences
 * This is a mock implementation - in production, you would integrate with:
 * - OpenAI API
 * - Anthropic Claude API
 * - Google Gemini API
 * - Custom ML model
 */

export interface AIServiceInterface {
  generateSuggestions(moodData: MoodData, preferences: UserPreferences): Promise<FoodSuggestion[]>;
  explainMoodMatch(mood: string, food: string): Promise<string>;
  getNutritionBenefit(food: string, mood: string): Promise<string>;
}

class AIService implements AIServiceInterface {
  private apiKey: string | null = null;
  private baseUrl: string = 'https://api.openai.com/v1'; // Example endpoint

  constructor(apiKey?: string) {
    this.apiKey = apiKey || null;
  }

  /**
   * Generate food suggestions based on user's mood and preferences
   */
  async generateSuggestions(
    moodData: MoodData, 
    preferences: UserPreferences
  ): Promise<FoodSuggestion[]> {
    // Mock implementation - replace with real AI API call
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Filter suggestions based on preferences
      let filtered = mockSuggestions.filter(suggestion => {
        // Filter by dietary restrictions
        if (preferences.dietary.length > 0) {
          // In a real implementation, you'd have dietary info for each suggestion
          return true; // Mock - assume all suggestions are compatible
        }
        return true;
      });

      // Customize based on mood
      filtered = this.customizeForMood(filtered, moodData);

      return filtered.slice(0, 4); // Return top 4 suggestions
    } catch (error) {
      console.error('Error generating suggestions:', error);
      return mockSuggestions.slice(0, 3);
    }

    // Real API implementation would look like:
    /*
    if (!this.apiKey) {
      throw new Error('AI API key not configured');
    }

    const prompt = this.buildPrompt(moodData, preferences);
    
    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are a nutrition and mood expert. Generate food suggestions based on user mood and preferences.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.7,
      }),
    });

    const data = await response.json();
    return this.parseSuggestions(data.choices[0].message.content);
    */
  }

  /**
   * Explain why a food matches a particular mood
   */
  async explainMoodMatch(mood: string, food: string): Promise<string> {
    // Mock implementation
    const explanations: Record<string, Record<string, string>> = {
      stressed: {
        'mac & cheese': 'Comfort foods like mac & cheese contain carbohydrates that boost serotonin production, helping to calm stress and improve mood.',
        'chocolate': 'Dark chocolate contains compounds that can reduce cortisol levels and trigger endorphin release.',
      },
      tired: {
        'salad': 'Fresh greens provide B vitamins and iron that help combat fatigue and increase energy levels.',
        'coffee': 'Caffeine provides immediate energy boost and improved mental alertness.',
      },
      happy: {
        'fruit': 'Natural sugars in fruits provide sustained energy to maintain positive mood.',
        'smoothie': 'Colorful smoothies with antioxidants support overall brain health and mood stability.',
      }
    };

    return explanations[mood]?.[food.toLowerCase()] || 
      'This food contains nutrients that can positively impact your current mood state.';
  }

  /**
   * Get nutrition benefits for specific mood
   */
  async getNutritionBenefit(food: string, mood: string): Promise<string> {
    // Mock implementation - in production, you'd have a comprehensive nutrition database
    const benefits: Record<string, string> = {
      'dark chocolate': 'Rich in flavonoids and magnesium, which can reduce stress hormones and promote relaxation.',
      'salmon': 'High in omega-3 fatty acids that support brain health and mood regulation.',
      'spinach': 'Contains folate and iron, essential for neurotransmitter production and energy.',
      'avocado': 'Healthy fats support brain function and help stabilize mood.',
      'berries': 'Antioxidants protect brain cells and may improve cognitive function.',
    };

    return benefits[food.toLowerCase()] || 
      'Contains essential nutrients that support overall brain health and mood balance.';
  }

  /**
   * Customize suggestions based on mood
   */
  private customizeForMood(suggestions: FoodSuggestion[], moodData: MoodData): FoodSuggestion[] {
    return suggestions.map(suggestion => {
      // Customize mood match explanation based on current mood
      let customMoodMatch = suggestion.moodMatch;
      
      if (moodData.mood.includes('stress')) {
        customMoodMatch = `Great for stress relief - ${suggestion.moodMatch.toLowerCase()}`;
      } else if (moodData.mood.includes('tired')) {
        customMoodMatch = `Perfect energy booster - ${suggestion.moodMatch.toLowerCase()}`;
      } else if (moodData.mood.includes('happy')) {
        customMoodMatch = `Maintains your positive mood - ${suggestion.moodMatch.toLowerCase()}`;
      }

      return {
        ...suggestion,
        moodMatch: customMoodMatch
      };
    });
  }

  /**
   * Build prompt for AI API (for real implementation)
   */
  private buildPrompt(moodData: MoodData, preferences: UserPreferences): string {
    return `
      User Context:
      - Mood: ${moodData.mood} (intensity: ${moodData.intensity}/10)
      - Activity: ${moodData.activity}
      - Time of day: ${moodData.timeOfDay}
      - Dietary preferences: ${preferences.dietary.join(', ') || 'None'}
      - Allergies: ${preferences.allergies.join(', ') || 'None'}

      Please suggest 4 food options (mix of recipes, restaurants, and ingredients) that would:
      1. Match the user's current mood and context
      2. Respect their dietary preferences and allergies
      3. Be appropriate for the time of day and activity
      4. Include mood-food science explanations

      Format as JSON array with: name, type, moodMatch, nutritionBenefit, rating, time, difficulty/distance/price
    `;
  }

  /**
   * Parse AI response into FoodSuggestion objects (for real implementation)
   */
  private parseSuggestions(aiResponse: string): FoodSuggestion[] {
    // Parse AI response and convert to FoodSuggestion objects
    // This would depend on the AI model's response format
    return [];
  }
}

// Export singleton instance
export const aiService = new AIService();

// Export class for testing or custom configuration
export { AIService };