import { Trip } from '../types/trip';

const STORAGE_KEY_SAVED = 'ai_trip_planner_saved_trips';
const STORAGE_KEY_FAVORITES = 'ai_trip_planner_favorite_trips';

export function getSavedTrips(): Trip[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SAVED);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Failed to parse saved trips from localStorage', e);
    return [];
  }
}

export function saveTripToStorage(trip: Trip): Trip[] {
  try {
    const current = getSavedTrips();
    // Prevent duplicate entries
    const filtered = current.filter((t) => t.id !== trip.id);
    const updated = [trip, ...filtered].slice(0, 10); // Keep last 10
    localStorage.setItem(STORAGE_KEY_SAVED, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Failed to save trip to localStorage', e);
    return [];
  }
}

export function deleteSavedTrip(tripId: string): Trip[] {
  try {
    const current = getSavedTrips();
    const updated = current.filter((t) => t.id !== tripId);
    localStorage.setItem(STORAGE_KEY_SAVED, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Failed to delete saved trip', e);
    return [];
  }
}
