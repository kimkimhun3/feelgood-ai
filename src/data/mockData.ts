import { FoodSuggestion } from '../types';

export const mockSuggestions: FoodSuggestion[] = [
  {
    id: 1,
    name: "Comfort Mac & Cheese",
    type: 'recipe',
    moodMatch: "Perfect comfort food for stress relief",
    nutritionBenefit: "Carbs boost serotonin for mood elevation",
    image: "🧀",
    rating: 4.8,
    time: "25 min",
    difficulty: "Easy"
  },
  {
    id: 2,
    name: "Green Goddess Cafe",
    type: 'restaurant',
    moodMatch: "Fresh, energizing atmosphere",
    nutritionBenefit: "Nutrient-dense greens for mental clarity",
    image: "🥗",
    rating: 4.6,
    time: "12 min",
    distance: "0.8 miles"
  },
  {
    id: 3,
    name: "Dark Chocolate & Berries",
    type: 'ingredient',
    moodMatch: "Natural mood boosters",
    nutritionBenefit: "Antioxidants and endorphin release",
    image: "🍫",
    rating: 4.9,
    time: "5 min",
    price: "$8.50"
  },
  {
    id: 4,
    name: "Mediterranean Bowl",
    type: 'recipe',
    moodMatch: "Balanced nutrition for stable mood",
    nutritionBenefit: "Omega-3s and fiber for brain health",
    image: "🥙",
    rating: 4.7,
    time: "20 min",
    difficulty: "Medium"
  },
  {
    id: 5,
    name: "Sunny Side Cafe",
    type: 'restaurant',
    moodMatch: "Bright, uplifting environment",
    nutritionBenefit: "Protein-rich options for sustained energy",
    image: "🍳",
    rating: 4.5,
    time: "15 min",
    distance: "1.2 miles"
  },
  {
    id: 6,
    name: "Chamomile Tea & Honey",
    type: 'ingredient',
    moodMatch: "Calming ritual for relaxation",
    nutritionBenefit: "Natural compounds reduce anxiety",
    image: "🍵",
    rating: 4.4,
    time: "3 min",
    price: "$6.75"
  }
];

export const moodEmojis = [
  { emoji: '😊', mood: 'happy', color: 'from-yellow-400 to-orange-400' },
  { emoji: '😐', mood: 'neutral', color: 'from-gray-400 to-gray-500' },
  { emoji: '😔', mood: 'sad', color: 'from-blue-400 to-blue-500' },
  { emoji: '😤', mood: 'stressed', color: 'from-red-400 to-red-500' },
  { emoji: '😴', mood: 'tired', color: 'from-purple-400 to-purple-500' },
  { emoji: '🤗', mood: 'excited', color: 'from-green-400 to-green-500' }
];

export const activities = ['working', 'exercising', 'relaxing', 'socializing', 'studying', 'traveling'];

export const dietaryOptions = ['Vegetarian', 'Vegan', 'Gluten-Free', 'Keto', 'Halal', 'Kosher', 'Paleo'];

export const allergyOptions = ['Nuts', 'Dairy', 'Eggs', 'Shellfish', 'Soy', 'Fish'];

export const happyFoods = [
  '🥗 Mediterranean Salad',
  '🍲 Comfort Soup',
  '🍫 Dark Chocolate'
];

export const moodTrends = {
  mostHappyDay: 'Friday',
  favoriteTime: 'Evening',
  stressReliefFood: '🍜 Ramen'
};