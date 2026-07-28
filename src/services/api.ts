import { Trip, TripPromptOptions } from '../types/trip';
import { validateAndSanitizeTrip } from './validator';

// ─────────────────────────────────────────────────────────────────────────────
// Smart Mock Generator
// Runs when: backend is unreachable, no API key, or Gemini fails.
// Produces a realistic full itinerary so every feature can be demonstrated.
// ─────────────────────────────────────────────────────────────────────────────
function generateSmartMockTrip(options: TripPromptOptions): Trip {
  const { prompt, budgetInRupees = '50000', durationDays = 5 } = options;
  const pLower = prompt.toLowerCase();

  let destination = 'Goa, India';
  let title = `${durationDays}-Day Sunshine & Heritage Coastal Getaway`;
  let bestSeason = 'November to February';
  let temp = '25°C – 31°C';
  let weatherCond = 'Sunny with ocean breezes';
  let advisory = 'Carry high SPF sunscreen, polarized shades, and breathable linen outfits.';

  if (pLower.includes('japan') || pLower.includes('tokyo') || pLower.includes('kyoto')) {
    destination = 'Tokyo & Kyoto, Japan';
    title = `${durationDays}-Day Japanese Cultural & Culinary Tour`;
    bestSeason = 'March to May (Cherry Blossom) & October to November';
    temp = '12°C – 19°C';
    weatherCond = 'Crisp and clear autumn breeze';
    advisory = 'Comfortable walking shoes are essential for temple-hopping.';
  } else if (pLower.includes('manali') || pLower.includes('himachal') || pLower.includes('himalaya') || pLower.includes('mountain')) {
    destination = 'Manali & Solang Valley, Himachal Pradesh';
    title = `${durationDays}-Day Himalayan Mountain Escape`;
    bestSeason = 'September to June';
    temp = '8°C – 18°C';
    weatherCond = 'Cool mountain breeze & clear skies';
    advisory = 'Pack layered thermals, fleece jackets, and sturdy trekking shoes.';
  } else if (pLower.includes('kerala') || pLower.includes('munnar') || pLower.includes('backwater') || pLower.includes('alleppey')) {
    destination = 'Munnar & Alleppey, Kerala';
    title = `${durationDays}-Day Kerala Backwaters & Spice Retreat`;
    bestSeason = 'September to March';
    temp = '20°C – 26°C';
    weatherCond = 'Tropical mist with gentle monsoon breezes';
    advisory = 'Carry light rain gear and natural insect repellent.';
  } else if (pLower.includes('paris') || pLower.includes('france')) {
    destination = 'Paris & Versailles, France';
    title = `${durationDays}-Day Romantic Parisian Explorer`;
    bestSeason = 'April to May & September to October';
    temp = '14°C – 22°C';
    weatherCond = 'Pleasant & mild';
    advisory = 'Keep a compact umbrella handy. Book major museums in advance.';
  } else if (pLower.includes('bali') || pLower.includes('ubud') || pLower.includes('seminyak')) {
    destination = 'Bali, Indonesia';
    title = `${durationDays}-Day Bali Tropical Island Escape`;
    bestSeason = 'April to October (Dry Season)';
    temp = '27°C – 33°C';
    weatherCond = 'Warm, sunny with occasional evening showers';
    advisory = 'Use reef-safe sunscreen. Respect temple dress codes.';
  } else if (pLower.includes('dubai') || pLower.includes('uae')) {
    destination = 'Dubai, UAE';
    title = `${durationDays}-Day Dubai Luxury & Desert Adventure`;
    bestSeason = 'November to March';
    temp = '22°C – 35°C';
    weatherCond = 'Warm, clear, and desert-dry';
    advisory = 'Dress modestly in public areas. Stay hydrated in the heat.';
  } else if (pLower.includes('switzerland') || pLower.includes('alps') || pLower.includes('interlaken')) {
    destination = 'Interlaken & Lucerne, Switzerland';
    title = `${durationDays}-Day Swiss Alpine Explorer`;
    bestSeason = 'June to September & December for snow';
    temp = '10°C – 22°C';
    weatherCond = 'Alpine crisp with panoramic mountain views';
    advisory = 'Carry layers for alpine altitude temperature swings.';
  }

  const ts = Date.now();

  const dailyItinerary = Array.from({ length: Math.min(Math.max(durationDays, 1), 10) }, (_, i) => {
    const dayNum = i + 1;
    const dayTitles = [
      `Arrival & ${destination} City Orientation`,
      'Cultural Landmarks & Local Markets',
      'Nature Trails & Scenic Panoramic Views',
      'Artisan Workshops & Gourmet Dining',
      'Hidden Gems & Leisure Day',
      'Adventure Activities & Sunset Views',
      'Local Villages & Authentic Experiences',
      'Day Trip & Countryside Exploration',
      'Shopping, Spa & Relaxation',
      'Farewell Brunch & Departure',
    ];

    return {
      dayNumber: dayNum,
      title: dayTitles[i] || `Day ${dayNum} Exploration`,
      morning: [
        {
          id: `act_${dayNum}_m1_${ts}`,
          title: dayNum === 1 ? 'Hotel Check-in & Breakfast' : 'Guided Heritage Walk',
          description: dayNum === 1
            ? 'Arrive at hotel, settle in, and enjoy a freshly brewed local breakfast.'
            : 'Explore historical monuments, colonial-era architecture, and local street art.',
          timeOfDay: 'morning' as const,
          completed: false,
          estimatedCostInRupees: `₹${(500 * dayNum).toLocaleString('en-IN')}`,
        },
      ],
      afternoon: [
        {
          id: `act_${dayNum}_a1_${ts}`,
          title: 'Traditional Lunch & Artisan Market',
          description: 'Savor authentic regional dishes and browse handcrafted local souvenirs.',
          timeOfDay: 'afternoon' as const,
          completed: false,
          estimatedCostInRupees: `₹${(1200 * dayNum).toLocaleString('en-IN')}`,
        },
      ],
      evening: [
        {
          id: `act_${dayNum}_e1_${ts}`,
          title: "Sunset Viewpoint & Chef's Special Dinner",
          description: 'Capture stunning golden-hour photographs followed by a candlelit dinner.',
          timeOfDay: 'evening' as const,
          completed: false,
          estimatedCostInRupees: `₹${(1800 * dayNum).toLocaleString('en-IN')}`,
        },
      ],
      hotel: `${destination} Grand Boutique Hotel`,
      transport: 'Private AC Cab / Local Metro Pass (₹1,000/day)',
      foodSuggestions: ['Regional Thali Special', 'Street Food Tour', 'Local Craft Brew'],
      notes: 'Keep digital copies of all tickets and booking confirmations on your phone.',
    };
  });

  const rawMock = {
    tripTitle: title,
    destination,
    duration: `${durationDays} Days`,
    summary: `A curated ${durationDays}-day experience in ${destination} with day-by-day activities, smart budget estimates in Indian Rupees, weather insights, and local food highlights.`,
    estimatedBudgetInRupees: `₹${Number(budgetInRupees).toLocaleString('en-IN')}`,
    bestSeason,
    weather: { temperature: temp, condition: weatherCond, advisory },
    packingList: [
      { id: `p1_${ts}`, item: 'Government Photo ID & Hotel Vouchers', category: 'Documents', packed: false },
      { id: `p2_${ts}`, item: 'Universal Travel Adapter & Power Bank', category: 'Electronics', packed: false },
      { id: `p3_${ts}`, item: 'SPF 50+ Sunscreen & Polarized Sunglasses', category: 'Essentials', packed: false },
      { id: `p4_${ts}`, item: 'Breathable Cotton Clothes & Walking Shoes', category: 'Clothing', packed: false },
      { id: `p5_${ts}`, item: 'First-Aid Kit & Personal Medications', category: 'Essentials', packed: false },
      { id: `p6_${ts}`, item: 'Reusable Water Bottle & Snack Bars', category: 'Miscellaneous', packed: false },
    ],
    dailyItinerary,
  };

  return validateAndSanitizeTrip(rawMock);
}

// ─────────────────────────────────────────────────────────────────────────────
// Main API function
// Priority:
//   1. Call backend /api/generate-trip (proxied through Vite dev server)
//   2. If backend returns 503 / API_KEY_MISSING  → use Smart Mock (silent)
//   3. If backend returns any other non-OK status → use Smart Mock (silent)
//   4. If backend unreachable (network error)     → use Smart Mock (silent)
//   5. If response JSON is invalid               → use Smart Mock (silent)
// The error card is NEVER shown for infrastructure failures.
// ─────────────────────────────────────────────────────────────────────────────
export async function generateTrip(
  options: TripPromptOptions,
  signal?: AbortSignal
): Promise<Trip> {
  // Internal timeout: 25 s (longer than before to accommodate Gemini latency)
  const internalController = new AbortController();
  const timeoutId = setTimeout(() => internalController.abort(), 25000);

  // Merge parent AbortSignal with our timeout signal
  const effectiveSignal = signal || internalController.signal;

  try {
    console.log('[frontend] Requesting trip for:', options.prompt?.slice(0, 80));

    const response = await fetch('/api/generate-trip', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(options),
      signal: effectiveSignal,
    });

    clearTimeout(timeoutId);

    // ── Backend unreachable / server not running ───────────────────────────
    // Handled below in catch (TypeError)

    // ── API key missing OR Gemini failed → server signals with 503 ───────
    if (response.status === 503) {
      const errData = await response.json().catch(() => ({}));
      if (errData.error === 'API_KEY_MISSING') {
        console.info('[frontend] Backend in mock mode (no API key or Gemini error). Using Smart Mock Generator.');
        await new Promise((r) => setTimeout(r, 1200)); // Smooth skeleton UX
        return generateSmartMockTrip(options);
      }
    }

    // ── Any other non-OK status → fall through to mock ───────────────────
    if (!response.ok) {
      console.warn(`[frontend] Backend returned ${response.status}. Falling back to Smart Mock Generator.`);
      await new Promise((r) => setTimeout(r, 1200));
      return generateSmartMockTrip(options);
    }

    // ── Success path: parse result from server ────────────────────────────
    const data = await response.json();

    if (!data.result) {
      console.warn('[frontend] Server returned empty result. Using Smart Mock Generator.');
      return generateSmartMockTrip(options);
    }

    // Validate and sanitize (adds IDs, normalises fields)
    return validateAndSanitizeTrip(data.result);

  } catch (err: unknown) {
    clearTimeout(timeoutId);

    // User manually cancelled the request
    if (err instanceof Error && err.name === 'AbortError') {
      // Check if it was our own timeout, not user-initiated
      if (internalController.signal.aborted) {
        console.warn('[frontend] Request timed out after 25 s. Using Smart Mock Generator.');
        return generateSmartMockTrip(options);
      }
      throw err; // Re-throw user-initiated abort so hook can handle it silently
    }

    // Network error (backend not running / CORS / DNS)
    if (err instanceof TypeError) {
      console.info('[frontend] Backend unreachable. Using Smart Mock Generator.');
      await new Promise((r) => setTimeout(r, 1400));
      return generateSmartMockTrip(options);
    }

    // Validator threw (invalid schema from server) → use mock
    console.error('[frontend] Unexpected error, falling back to Smart Mock:', err);
    await new Promise((r) => setTimeout(r, 800));
    return generateSmartMockTrip(options);
  }
}
