import { useState, useRef, useCallback } from 'react';
import { Trip, TripPromptOptions } from '../types/trip';
import { generateTrip } from '../services/api';

export interface UseTripPlannerReturn {
  trip: Trip | null;
  loading: boolean;
  error: string | null;
  lastOptions: TripPromptOptions | null;
  generate: (options: TripPromptOptions) => Promise<void>;
  retry: () => Promise<void>;
  resetError: () => void;
  setTrip: React.Dispatch<React.SetStateAction<Trip | null>>;
}

/** Sanitize raw technical errors into a polite user-facing message. */
function sanitizeError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);

  if (raw.toLowerCase().includes('abort') || raw.includes('AbortError')) {
    return '';
  }
  if (raw.toLowerCase().includes('timeout') || raw.includes('20 seconds')) {
    return "The request took too long to respond. Please check your connection and try again.";
  }
  if (raw.includes('500') || raw.toLowerCase().includes('server error')) {
    return "We couldn't generate your itinerary right now. Our travel service is temporarily unavailable.";
  }
  if (raw.toLowerCase().includes('network') || raw.toLowerCase().includes('fetch')) {
    return "We couldn't reach the travel service. Please check your internet connection.";
  }
  if (raw.includes('validation') || raw.includes('schema')) {
    return "We received an unexpected response. Please try again or use a sample trip.";
  }
  // Generic fallback — never show raw technical strings
  return "We couldn't generate your itinerary right now. Please try again or load a sample trip.";
}

export function useTripPlanner(): UseTripPlannerReturn {
  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [lastOptions, setLastOptions] = useState<TripPromptOptions | null>(null);

  // Reference for request race condition safety
  const currentRequestId = useRef<number>(0);
  const activeAbortController = useRef<AbortController | null>(null);

  const generate = useCallback(async (options: TripPromptOptions) => {
    // Abort ongoing request if any
    if (activeAbortController.current) {
      activeAbortController.current.abort();
    }

    const requestId = ++currentRequestId.current;
    const controller = new AbortController();
    activeAbortController.current = controller;

    setLoading(true);
    setError(null);
    setLastOptions(options);

    // First attempt
    try {
      const result = await generateTrip(options, controller.signal);
      if (requestId === currentRequestId.current) {
        setTrip(result);
        setLoading(false);
      }
      return;
    } catch (err: unknown) {
      // If aborted by user — silent exit
      if (err instanceof Error && err.name === 'AbortError') return;
      if (requestId !== currentRequestId.current) return;

      // Auto-retry once after a short delay
      try {
        await new Promise((res) => setTimeout(res, 1800));
        const result2 = await generateTrip(options, controller.signal);
        if (requestId === currentRequestId.current) {
          setTrip(result2);
          setLoading(false);
        }
        return;
      } catch (retryErr: unknown) {
        if (retryErr instanceof Error && retryErr.name === 'AbortError') return;
        if (requestId !== currentRequestId.current) return;

        const friendlyMessage = sanitizeError(retryErr);
        if (friendlyMessage) {
          setError(friendlyMessage);
        }
        setLoading(false);
      }
    }
  }, []);

  const retry = useCallback(async () => {
    if (lastOptions) {
      await generate(lastOptions);
    }
  }, [lastOptions, generate]);

  const resetError = useCallback(() => {
    setError(null);
  }, []);

  return {
    trip,
    loading,
    error,
    lastOptions,
    generate,
    retry,
    resetError,
    setTrip,
  };
}
