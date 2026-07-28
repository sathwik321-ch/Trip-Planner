import React from 'react';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { PromptInputCard } from './PromptInputCard';
import { HeroIllustration } from './HeroIllustration';

export function HeroSection({ onGenerate, loading, inputCardRef }) {
  return (
    <section
      className="ambient-bg"
      style={{
        paddingTop: '3.5rem',
        paddingBottom: '4.5rem',
        borderBottom: '1px solid var(--border-color)',
        transition: 'var(--transition-theme)',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '3.5rem',
            alignItems: 'center',
          }}
        >
          {/* Left Column: Heading & Glassmorphism Input Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.4rem 0.95rem',
                borderRadius: '999px',
                background: 'var(--color-primary-light)',
                border: '1px solid var(--color-primary-border)',
                fontSize: '0.8125rem',
                fontWeight: 700,
                color: 'var(--color-primary)',
                marginBottom: '1.25rem',
              }}
            >
              <Compass size={14} />
              <span>Smart Travel Experience</span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 3.75rem)',
                lineHeight: 1.1,
                marginBottom: '1rem',
                color: 'var(--color-text-heading)',
                fontFamily: 'var(--font-display)',
                letterSpacing: '-0.03em',
              }}
            >
              Plan Your <span style={{ color: 'var(--color-primary)', background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Perfect Journey</span>
            </h1>

            <p
              style={{
                fontSize: '1.125rem',
                color: 'var(--color-text-muted)',
                lineHeight: 1.6,
                marginBottom: '2rem',
                maxWidth: '540px',
                fontWeight: 500,
              }}
            >
              Create beautiful personalized itineraries based on your destination, budget and travel style with Personalized Travel Planning.
            </p>

            {/* Glassmorphism Input Form Card */}
            <div ref={inputCardRef}>
              <PromptInputCard onGenerate={onGenerate} loading={loading} />
            </div>
          </motion.div>

          {/* Right Column: Interactive Illustration & Floating Destination Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <HeroIllustration />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
