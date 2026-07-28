import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Load .env from project root
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ─────────────────────────────────────────────────────────────────────────────
// System Instruction — sent as systemInstruction field (correct Gemini format)
// ─────────────────────────────────────────────────────────────────────────────
const SYSTEM_INSTRUCTION = `You are an expert Travel Concierge. Generate a complete, structured day-by-day travel itinerary.

CRITICAL RULES:
1. Return ONLY pure raw valid JSON — NO markdown, NO code fences (no \`\`\`json or \`\`\`).
2. ALL budget/cost figures MUST be in Indian Rupee format e.g. "₹45,000" or "₹1,200".
3. Build detailed morning, afternoon, and evening activities for every day.
4. Provide realistic hotel suggestions, transport advice, food highlights, and packing list.

Required JSON structure (follow exactly):
{
  "tripTitle": "string",
  "destination": "string",
  "duration": "string",
  "summary": "string",
  "estimatedBudgetInRupees": "₹XX,XXX",
  "bestSeason": "string",
  "weather": {
    "temperature": "string",
    "condition": "string",
    "advisory": "string"
  },
  "packingList": [
    { "item": "string", "category": "Essentials", "packed": false }
  ],
  "dailyItinerary": [
    {
      "dayNumber": 1,
      "title": "string",
      "morning": [{ "title": "string", "description": "string", "timeOfDay": "morning", "estimatedCostInRupees": "₹500" }],
      "afternoon": [{ "title": "string", "description": "string", "timeOfDay": "afternoon", "estimatedCostInRupees": "₹1,200" }],
      "evening": [{ "title": "string", "description": "string", "timeOfDay": "evening", "estimatedCostInRupees": "₹800" }],
      "hotel": "string",
      "transport": "string",
      "foodSuggestions": ["string"],
      "notes": "string"
    }
  ]
}`;

// ─────────────────────────────────────────────────────────────────────────────
// Helper: strip markdown fences and extract first valid JSON object from text
// ─────────────────────────────────────────────────────────────────────────────
function extractJSON(raw) {
  if (!raw || typeof raw !== 'string') return null;

  // Strip markdown code fences if present
  let cleaned = raw
    .replace(/```json\s*/gi, '')
    .replace(/```\s*/g, '')
    .trim();

  // Try direct parse first
  try {
    return JSON.parse(cleaned);
  } catch (_) {}

  // Attempt to extract the first {...} block (handles text before/after JSON)
  const match = cleaned.match(/\{[\s\S]*\}/);
  if (match) {
    try {
      return JSON.parse(match[0]);
    } catch (_) {}
  }

  return null;
}

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/generate-trip
// ─────────────────────────────────────────────────────────────────────────────
app.post('/api/generate-trip', async (req, res) => {
  console.log('\n[Trip Planner] ── New generate request ──────────────────────────');
  console.log('[Trip Planner] Body:', JSON.stringify(req.body, null, 2));

  const { prompt, budgetInRupees, durationDays, travelStyle } = req.body;

  if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
    console.warn('[Trip Planner] ✗ Bad request — prompt missing or empty');
    return res.status(400).json({
      error: 'INVALID_PROMPT',
      message: 'Prompt is required and must be a non-empty string.',
    });
  }

  const apiKey = process.env.GEMINI_API_KEY || process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    // No key → return 503 with API_KEY_MISSING so frontend smart-mock fires
    console.warn('[Trip Planner] ⚠ No GEMINI_API_KEY found. Returning 503 → frontend will use Smart Mock Generator.');
    return res.status(503).json({
      error: 'API_KEY_MISSING',
      message: 'No API key configured on the server. The app will use its built-in travel planner instead.',
    });
  }

  const fullUserPrompt = `Plan a trip based on: "${prompt}".
Preferences:
- Budget: ${budgetInRupees ? `₹${budgetInRupees}` : 'Flexible (Indian Rupees)'}
- Duration: ${durationDays ? `${durationDays} Days` : 'As requested'}
- Style: ${travelStyle || 'Balanced'}

Return strict JSON only. All costs in Indian Rupee (₹).`;

  try {
    // Correct Gemini REST endpoint with systemInstruction support
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`;

    console.log('[Trip Planner] → Calling Gemini API...');

    const geminiBody = {
      systemInstruction: {
        parts: [{ text: SYSTEM_INSTRUCTION }],
      },
      contents: [
        {
          role: 'user',
          parts: [{ text: fullUserPrompt }],
        },
      ],
      generationConfig: {
        temperature: 0.65,
        maxOutputTokens: 8192,
        responseMimeType: 'application/json',
      },
    };

    const geminiResponse = await fetch(geminiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(geminiBody),
    });

    console.log(`[Trip Planner] Gemini status: ${geminiResponse.status}`);

    if (!geminiResponse.ok) {
      const errBody = await geminiResponse.text();
      console.error(`[Trip Planner] ✗ Gemini ${geminiResponse.status} error body:`, errBody);
      // Return 503 + API_KEY_MISSING so frontend smart-mock fires
      return res.status(503).json({
        error: 'API_KEY_MISSING',
        message: `Gemini API returned ${geminiResponse.status}. Using built-in planner instead.`,
      });
    }

    const geminiData = await geminiResponse.json();
    const rawText = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawText) {
      const blockReason = geminiData?.promptFeedback?.blockReason || 'unknown';
      console.error('[Trip Planner] ✗ Empty Gemini text. Full response:', JSON.stringify(geminiData, null, 2));
      return res.status(503).json({
        error: 'API_KEY_MISSING',
        message: `Gemini returned empty content (reason: ${blockReason}). Using built-in planner.`,
      });
    }

    console.log('[Trip Planner] Gemini raw (first 300 chars):', rawText.slice(0, 300));

    // Extract and repair JSON
    const parsed = extractJSON(rawText);
    if (!parsed) {
      console.error('[Trip Planner] ✗ Could not extract JSON from Gemini text. Raw:', rawText);
      return res.status(503).json({
        error: 'API_KEY_MISSING',
        message: 'Gemini response could not be parsed as JSON. Using built-in planner.',
      });
    }

    console.log('[Trip Planner] ✓ Trip JSON parsed successfully. Sending to frontend.');
    return res.json({ result: parsed });

  } catch (err) {
    console.error('[Trip Planner] ✗ Unexpected error:', err?.message || err);
    // Never return raw 500 — always signal mock fallback
    return res.status(503).json({
      error: 'API_KEY_MISSING',
      message: 'Unexpected server error. Using built-in planner instead.',
    });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/health — lets you verify the server and key status instantly
// ─────────────────────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  const hasKey = !!(process.env.GEMINI_API_KEY || process.env.OPENROUTER_API_KEY);
  console.log(`[Trip Planner] Health check — apiKey: ${hasKey}`);
  res.json({
    status: 'ok',
    apiKeyConfigured: hasKey,
    mode: hasKey ? 'gemini-live' : 'smart-mock',
    timestamp: new Date().toISOString(),
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Start
// ─────────────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  const hasKey = !!(process.env.GEMINI_API_KEY || process.env.OPENROUTER_API_KEY);
  console.log(`\n✈️  Trip Planner Backend  →  http://localhost:${PORT}`);
  console.log(`   Mode   : ${hasKey ? '🟢 Gemini AI (API key loaded)' : '🟡 Smart Mock Generator (no API key — app still works fully)'}`);
  console.log(`   Health : http://localhost:${PORT}/api/health\n`);
});
