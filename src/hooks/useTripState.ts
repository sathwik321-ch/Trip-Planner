import { useCallback } from 'react';
import { Trip, Activity, PackingItem } from '../types/trip';

export function useTripState(
  trip: Trip | null,
  setTrip: React.Dispatch<React.SetStateAction<Trip | null>>
) {
  // Toggle packing checklist item
  const togglePackingItem = useCallback((itemId: string) => {
    setTrip((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        packingList: prev.packingList.map((item) =>
          item.id === itemId ? { ...item, packed: !item.packed } : item
        ),
      };
    });
  }, [setTrip]);

  // Add item to packing list
  const addPackingItem = useCallback((itemText: string, category: PackingItem['category']) => {
    setTrip((prev) => {
      if (!prev) return null;
      const newItem: PackingItem = {
        id: `pack_custom_${Date.now()}`,
        item: itemText,
        category,
        packed: false,
      };
      return {
        ...prev,
        packingList: [newItem, ...prev.packingList],
      };
    });
  }, [setTrip]);

  // Delete item from packing list
  const deletePackingItem = useCallback((itemId: string) => {
    setTrip((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        packingList: prev.packingList.filter((item) => item.id !== itemId),
      };
    });
  }, [setTrip]);

  // Toggle activity completion
  const toggleActivityCompleted = useCallback((dayNumber: number, activityId: string) => {
    setTrip((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        dailyItinerary: prev.dailyItinerary.map((day) => {
          if (day.dayNumber !== dayNumber) return day;

          const toggleList = (list: Activity[]) =>
            list.map((act) => (act.id === activityId ? { ...act, completed: !act.completed } : act));

          return {
            ...day,
            morning: toggleList(day.morning),
            afternoon: toggleList(day.afternoon),
            evening: toggleList(day.evening),
          };
        }),
      };
    });
  }, [setTrip]);

  // Delete activity from day
  const deleteActivity = useCallback((dayNumber: number, activityId: string) => {
    setTrip((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        dailyItinerary: prev.dailyItinerary.map((day) => {
          if (day.dayNumber !== dayNumber) return day;

          const filterList = (list: Activity[]) => list.filter((act) => act.id !== activityId);

          return {
            ...day,
            morning: filterList(day.morning),
            afternoon: filterList(day.afternoon),
            evening: filterList(day.evening),
          };
        }),
      };
    });
  }, [setTrip]);

  // Reorder activities within a slot
  const reorderActivities = useCallback(
    (
      dayNumber: number,
      slot: 'morning' | 'afternoon' | 'evening',
      startIndex: number,
      endIndex: number
    ) => {
      setTrip((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          dailyItinerary: prev.dailyItinerary.map((day) => {
            if (day.dayNumber !== dayNumber) return day;

            const list = [...day[slot]];
            const [removed] = list.splice(startIndex, 1);
            list.splice(endIndex, 0, removed);

            return {
              ...day,
              [slot]: list,
            };
          }),
        };
      });
    },
    [setTrip]
  );

  // Add activity to day
  const addActivity = useCallback(
    (dayNumber: number, slot: 'morning' | 'afternoon' | 'evening', activityData: Omit<Activity, 'id' | 'timeOfDay'>) => {
      setTrip((prev) => {
        if (!prev) return null;
        const newActivity: Activity = {
          ...activityData,
          id: `act_${dayNumber}_${slot}_${Date.now()}`,
          timeOfDay: slot,
          completed: false,
        };

        return {
          ...prev,
          dailyItinerary: prev.dailyItinerary.map((day) => {
            if (day.dayNumber !== dayNumber) return day;
            return {
              ...day,
              [slot]: [...day[slot], newActivity],
            };
          }),
        };
      });
    },
    [setTrip]
  );

  // Update personal notes per day
  const updateNotes = useCallback((dayNumber: number, notes: string) => {
    setTrip((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        dailyItinerary: prev.dailyItinerary.map((day) =>
          day.dayNumber === dayNumber ? { ...day, notes } : day
        ),
      };
    });
  }, [setTrip]);

  return {
    togglePackingItem,
    addPackingItem,
    deletePackingItem,
    toggleActivityCompleted,
    deleteActivity,
    reorderActivities,
    addActivity,
    updateNotes,
  };
}
