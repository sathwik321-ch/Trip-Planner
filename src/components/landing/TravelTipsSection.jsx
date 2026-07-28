import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Shield, Banknote, Camera, Globe, SunSnow } from 'lucide-react';

const TIPS = [
  {
    icon: <Lightbulb size={22} color="#f59e0b" />,
    bg: 'rgba(245,158,11,0.1)',
    title: 'Book Flights Early',
    tip: 'Booking flights 6–8 weeks in advance saves up to 40% on airfare, especially for international destinations.',
  },
  {
    icon: <Banknote size={22} color="#10b981" />,
    bg: 'rgba(16,185,129,0.1)',
    title: 'Smart Currency Exchange',
    tip: 'Exchange currency at bank ATMs at your destination. Avoid airport kiosks — they charge up to 15% more in fees.',
  },
  {
    icon: <Shield size={22} color="#3b82f6" />,
    bg: 'rgba(59,130,246,0.1)',
    title: 'Travel Insurance',
    tip: 'Always carry travel insurance covering medical emergencies, trip cancellations, and lost luggage for complete peace of mind.',
  },
  {
    icon: <Camera size={22} color="#ec4899" />,
    bg: 'rgba(236,72,153,0.1)',
    title: 'Respect Local Culture',
    tip: 'Research dress codes, local customs, and tipping etiquette before visiting. A little respect goes a long way.',
  },
  {
    icon: <Globe size={22} color="#8b5cf6" />,
    bg: 'rgba(139,92,246,0.1)',
    title: 'Download Offline Maps',
    tip: 'Download Google Maps offline for your destination before you travel. It works without data and can save you in remote areas.',
  },
  {
    icon: <SunSnow size={22} color="#06b6d4" />,
    bg: 'rgba(6,182,212,0.1)',
    title: 'Pack for the Season',
    tip: 'Always check the weather 5 days before departure. Layer your clothing for destinations with variable temperatures.',
  },
];

export function TravelTipsSection() {
  return (
    <section
      id="travel-tips-section"
      style={{
        paddingTop: '5rem',
        paddingBottom: '5rem',
        transition: 'var(--transition-theme)',
      }}
    >
      <div className="container">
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
            Essential Travel Tips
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
            Travel smarter with these expert tips curated for every kind of traveler.
          </motion.p>
        </div>

        {/* Tips Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {TIPS.map((tip, i) => (
            <motion.div
              key={tip.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              style={{
                display: 'flex',
                gap: '1rem',
                padding: '1.25rem 1.375rem',
                borderRadius: 'var(--radius-xl)',
                background: 'var(--color-bg-card)',
                border: '1px solid var(--border-color)',
                transition: 'box-shadow 0.2s ease, transform 0.2s ease',
                alignItems: 'flex-start',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                e.currentTarget.style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div
                style={{
                  flexShrink: 0,
                  width: '44px',
                  height: '44px',
                  borderRadius: 'var(--radius-md)',
                  background: tip.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {tip.icon}
              </div>
              <div>
                <h4
                  style={{
                    fontSize: '0.9375rem',
                    fontWeight: 700,
                    color: 'var(--color-text-heading)',
                    marginBottom: '0.375rem',
                    fontFamily: 'var(--font-display)',
                  }}
                >
                  {tip.title}
                </h4>
                <p style={{ fontSize: '0.84375rem', color: 'var(--color-text-muted)', lineHeight: 1.55 }}>
                  {tip.tip}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
