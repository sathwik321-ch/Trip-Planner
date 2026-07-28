import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQS = [
  {
    q: 'How does Trip Planner create my itinerary?',
    a: "Trip Planner generates a personalized day-by-day travel plan based on your destination, budget, trip duration, and travel style. It structures your trip with morning, afternoon, and evening activities, hotel suggestions, food highlights, and estimated costs.",
  },
  {
    q: 'Is my trip data saved after I close the browser?',
    a: "Yes! When you generate a trip, it's automatically saved to your browser's local storage. You can also manually save trips using the 'Save Trip' button, and access all saved trips from the 'Saved' section in the navbar.",
  },
  {
    q: "Can I customize the itinerary after it's generated?",
    a: "Absolutely. You can drag and drop activities to reorder them, add custom activities to any day and time slot, delete activities you don't want, mark activities as completed, favorite activities, and add personal notes to each day.",
  },
  {
    q: 'What currencies does the budget breakdown support?',
    a: "Budgets are estimated in Indian Rupees (₹). The built-in Currency Converter in your itinerary overview converts your trip budget to USD, EUR, GBP, JPY, AED, and other major currencies in real-time.",
  },
  {
    q: 'Can I export or share my itinerary?',
    a: "Yes! Use the 'Export & Share' button on your trip banner to copy a formatted text summary, copy raw JSON, download a JSON file, share via the Web Share API (on mobile), or print as a PDF.",
  },
  {
    q: 'Does Trip Planner work for international destinations?',
    a: "Yes. Trip Planner supports destinations worldwide including Japan, Bali, Dubai, Paris, Switzerland, and more. Simply enter any destination and your preferences to get a detailed international travel plan.",
  },
  {
    q: 'What is the Map View feature?',
    a: "The Map View opens an interactive Google Maps preview for your destination directly inside Trip Planner. It shows key itinerary landmarks and lets you open directions in Google Maps with one click.",
  },
  {
    q: 'Does Trip Planner work offline?',
    a: "The core trip planning requires an internet connection. However, trips you have already generated are saved locally and can be viewed offline through the Saved Trips drawer.",
  },
];

function FaqItem({ item, index }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      style={{
        borderRadius: 'var(--radius-lg)',
        background: 'var(--color-bg-card)',
        border: '1px solid var(--border-color)',
        overflow: 'hidden',
        transition: 'box-shadow 0.2s ease',
        boxShadow: open ? 'var(--shadow-md)' : 'none',
      }}
    >
      {/* Question Row */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1.125rem 1.375rem',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          gap: '1rem',
        }}
      >
        <span
          style={{
            fontSize: '0.9375rem',
            fontWeight: 700,
            color: 'var(--color-text-heading)',
            lineHeight: 1.4,
          }}
        >
          {item.q}
        </span>
        <span
          style={{
            flexShrink: 0,
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            background: open ? 'var(--color-primary)' : 'var(--color-bg-app)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background 0.2s ease',
          }}
        >
          {open ? (
            <ChevronUp size={16} color="#fff" />
          ) : (
            <ChevronDown size={16} color="var(--color-text-muted)" />
          )}
        </span>
      </button>

      {/* Answer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ overflow: 'hidden' }}
          >
            <div
              style={{
                padding: '0 1.375rem 1.25rem',
                borderTop: '1px solid var(--border-color-light)',
                paddingTop: '0.875rem',
              }}
            >
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.7 }}>
                {item.a}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FaqSection() {
  return (
    <section
      id="faq-section"
      style={{
        paddingTop: '5rem',
        paddingBottom: '5rem',
        background: 'var(--color-bg-app)',
        borderTop: '1px solid var(--border-color)',
        transition: 'var(--transition-theme)',
      }}
    >
      <div className="container" style={{ maxWidth: '780px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              fontWeight: 800,
              color: 'var(--color-text-heading)',
              fontFamily: 'var(--font-display)',
              letterSpacing: '-0.02em',
              marginBottom: '0.75rem',
            }}
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{
              fontSize: '1.0625rem',
              color: 'var(--color-text-muted)',
              maxWidth: '520px',
              margin: '0 auto',
              fontWeight: 500,
            }}
          >
            Everything you need to know about planning your trip with Trip Planner.
          </motion.p>
        </div>

        {/* Accordion */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {FAQS.map((item, i) => (
            <FaqItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
