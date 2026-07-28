import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plane, Sparkles } from 'lucide-react';
import { LoadingSkeleton } from './LoadingSkeleton';

const QUOTES = [
  '“Travel is the only thing you buy that makes you richer.”',
  '“To travel is to live.” — Hans Christian Andersen',
  '“Not all those who wander are lost.” — J.R.R. Tolkien',
  '“The journey of a thousand miles begins with a single step.” — Lao Tzu',
  '“Life is short and the world is wide.”',
];

export function LoadingState() {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    const qInterval = setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % QUOTES.length);
    }, 3200);

    const pInterval = setInterval(() => {
      setProgress((prev) => (prev >= 94 ? 94 : prev + 6));
    }, 350);

    return () => {
      clearInterval(qInterval);
      clearInterval(pInterval);
    };
  }, []);

  return (
    <div style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        {/* Animated Flying Airplane Header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card"
          style={{
            padding: '2.5rem 2rem',
            textAlign: 'center',
            marginBottom: '2rem',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: 'var(--color-primary-light)',
              color: 'var(--color-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.25rem auto',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <motion.div
              animate={{ rotate: [0, 15, -15, 0], y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Plane size={30} />
            </motion.div>
          </div>

          <h3 style={{ fontSize: '1.5rem', color: 'var(--color-text-heading)', marginBottom: '0.5rem', fontFamily: 'var(--font-display)' }}>
            Curating Your Bespoke Travel Itinerary
          </h3>

          {/* Rotating Quote */}
          <motion.p
            key={quoteIdx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              fontSize: '1rem',
              color: 'var(--color-text-muted)',
              fontStyle: 'italic',
              marginBottom: '1.75rem',
              minHeight: '1.6em',
            }}
          >
            {QUOTES[quoteIdx]}
          </motion.p>

          {/* Progress Bar */}
          <div style={{ maxWidth: '440px', margin: '0 auto' }}>
            <div style={{ height: '7px', background: 'var(--color-bg-card-subtle)', borderRadius: '999px', overflow: 'hidden', marginBottom: '0.65rem' }}>
              <motion.div
                style={{
                  width: `${progress}%`,
                  height: '100%',
                  background: 'var(--color-primary-gradient)',
                  transition: 'width 0.3s ease',
                  borderRadius: '999px',
                }}
              />
            </div>
            <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-primary)' }}>
              Structuring day-by-day activities & budget estimates... {progress}%
            </span>
          </div>
        </motion.div>

        {/* Shimmer Skeleton Cards */}
        <LoadingSkeleton />
      </div>
    </div>
  );
}
