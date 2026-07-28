import { z } from 'zod';
import { Trip } from '../types/trip';

// Activity Zod Schema
const ActivitySchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, 'Activity title is required'),
  description: z.string().default(''),
  timeOfDay: z.enum(['morning', 'afternoon', 'evening']).catch('morning'),
  completed: z.boolean().optional().default(false),
  estimatedCostInRupees: z.union([z.string(), z.number()]).optional().default('Included'),
});

// Day Itinerary Zod Schema
const DayItinerarySchema = z.object({
  dayNumber: z.number().int().positive(),
  title: z.string().min(1, 'Day title is required'),
  morning: z.array(ActivitySchema).default([]),
  afternoon: z.array(ActivitySchema).default([]),
  evening: z.array(ActivitySchema).default([]),
  hotel: z.string().default('Local recommended hotel / stay'),
  transport: z.string().default('Local cabs / metro / walking'),
  foodSuggestions: z.array(z.string()).default([]),
  notes: z.string().optional().default(''),
});

// Packing Item Zod Schema
const PackingItemSchema = z.object({
  id: z.string().optional(),
  item: z.string().min(1),
  category: z.enum(['Essentials', 'Clothing', 'Electronics', 'Documents', 'Miscellaneous']).catch('Essentials'),
  packed: z.boolean().default(false),
});

// Weather Info Zod Schema
const WeatherSchema = z.object({
  temperature: z.string().default('22°C - 28°C'),
  condition: z.string().default('Pleasant & Clear'),
  advisory: z.string().default('Carry light cottons and comfortable footwear.'),
});

// Full Trip Schema
export const TripSchema = z.object({
  id: z.string().optional(),
  tripTitle: z.string().min(1, 'Trip title is missing'),
  destination: z.string().min(1, 'Destination is missing'),
  duration: z.string().min(1, 'Duration is missing'),
  summary: z.string().min(1, 'Trip summary is missing'),
  estimatedBudgetInRupees: z.union([z.string(), z.number()]).transform((val) => {
    const str = String(val);
    if (!str.includes('₹') && !str.toLowerCase().includes('inr')) {
      return `₹${str}`;
    }
    return str;
  }),
  bestSeason: z.string().default('October to March'),
  weather: WeatherSchema.default({}),
  packingList: z.array(PackingItemSchema).default([]),
  dailyItinerary: z.array(DayItinerarySchema).min(1, 'At least one day itinerary is required'),
  createdAt: z.string().optional(),
});

/**
 * Validates and sanitizes raw JSON output from AI.
 * Ensures IDs exist for drag-and-drop and state toggling.
 */
export function validateAndSanitizeTrip(rawData: unknown): Trip {
  let parsedJson: unknown = rawData;

  // Handle case where rawData is a JSON string
  if (typeof rawData === 'string') {
    try {
      // Remove markdown code fences if present e.g. ```json ... ```
      const cleaned = rawData
        .replace(/```json/g, '')
        .replace(/```/g, '')
        .trim();
      parsedJson = JSON.parse(cleaned);
    } catch (e) {
      throw new Error(`Invalid JSON format from AI response: ${e instanceof Error ? e.message : String(e)}`);
    }
  }

  // Validate using Zod
  const result = TripSchema.safeParse(parsedJson);

  if (!result.success) {
    const issues = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join(', ');
    throw new Error(`Trip JSON schema validation failed: ${issues}`);
  }

  const tripData = result.data;

  // Post-process to inject IDs if missing
  const timestamp = Date.now();
  const tripId = tripData.id || `trip_${timestamp}`;

  const sanitizedPackingList = tripData.packingList.map((p, idx) => ({
    ...p,
    id: p.id || `pack_${idx}_${timestamp}`,
    packed: p.packed ?? false,
  }));

  const sanitizedDailyItinerary = tripData.dailyItinerary.map((day, dIdx) => {
    const processActivities = (activities: typeof day.morning, slot: 'morning' | 'afternoon' | 'evening') =>
      (activities || []).map((act, aIdx) => ({
        ...act,
        id: act.id || `act_${dIdx}_${slot}_${aIdx}_${timestamp}`,
        timeOfDay: slot,
        completed: act.completed ?? false,
      }));

    return {
      ...day,
      morning: processActivities(day.morning, 'morning'),
      afternoon: processActivities(day.afternoon, 'afternoon'),
      evening: processActivities(day.evening, 'evening'),
    };
  });

  return {
    ...tripData,
    id: tripId,
    packingList: sanitizedPackingList,
    dailyItinerary: sanitizedDailyItinerary,
    createdAt: tripData.createdAt || new Date().toISOString(),
  };
}
