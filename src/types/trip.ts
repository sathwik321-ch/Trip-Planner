export interface Activity {
  id: string;
  title: string;
  description: string;
  timeOfDay: 'morning' | 'afternoon' | 'evening';
  completed?: boolean;
  estimatedCostInRupees?: string | number;
}

export interface DayItinerary {
  dayNumber: number;
  title: string;
  morning: Activity[];
  afternoon: Activity[];
  evening: Activity[];
  hotel: string;
  transport: string;
  foodSuggestions: string[];
  notes?: string;
}

export interface PackingItem {
  id: string;
  item: string;
  category: 'Essentials' | 'Clothing' | 'Electronics' | 'Documents' | 'Miscellaneous';
  packed: boolean;
}

export interface WeatherInfo {
  temperature: string;
  condition: string;
  advisory: string;
}

export interface Trip {
  id: string;
  tripTitle: string;
  destination: string;
  duration: string;
  summary: string;
  estimatedBudgetInRupees: string;
  bestSeason: string;
  weather: WeatherInfo;
  packingList: PackingItem[];
  dailyItinerary: DayItinerary[];
  createdAt?: string;
}

export interface TripPromptOptions {
  prompt: string;
  budgetInRupees?: string;
  durationDays?: number;
  travelStyle?: string;
}
