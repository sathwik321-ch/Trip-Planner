import React from 'react';
import { motion } from 'framer-motion';
import { Map, Wallet, CloudSun, Shuffle, Shield, Clock } from 'lucide-react';

const FEATURES = [
  {
    icon: <Map size={26} color="#3b82f6" />,
    bg: 'rgba(59,130,246,0.1)',
    title: 'Day-by-Day Itineraries',
    desc: 'Get a fully detailed day-by-day travel plan with morning, afternoon and evening activities tailored to your destination.',
  },
  {
    icon: <Wallet size={26} color="#10b981" />,
    bg: 'rgba(16,185,129,0.1)',
    title: 'Smart Budget Breakdown',
    desc: 'Every itinerary includes estimated costs per activity, daily averages, and a full trip budget overview in Indian Rupees.',
  },
  {
    icon: <CloudSun size={26} color="#f59e0b" />,
    bg: 'rgba(245,158,11,0.1)',
    title: 'Weather & Season Insights',
    desc: 'Get climate forecasts and seasonal travel advice for your destination so you can pack and plan with confidence.',
  },
  {
    icon: <Shuffle size={26} color="#8b5cf6" />,
    bg: 'rgba(139,92,246,0.1)',
    title: 'Drag & Drop Flexibility',
    desc: 'Reorder activities within your itinerary using drag-and-drop. Add custom activities, mark completed items, and take notes.',
  },
  {
    icon: <Shield size={26} color="#06b6d4" />,
    bg: 'rgba(6,182,212,0.1)',
    title: 'Packing Checklist',
    desc: 'Auto-generated smart packing lists based on your trip duration, destination type and travel style. Never forget essentials.',
  },
  {
    icon: <Clock size={26} color="#ec4899" />,
    bg: 'rgba(236,72,153,0.1)',
    title: 'Save & Export Trips',
    desc: 'Save unlimited trips locally, export to JSON, copy as a formatted text summary, share via Web Share API, or print as PDF.',
  },
];

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-section"
      style={{
        paddingTop: '5rem',
        paddingBottom: '5rem',
        background: 'var(--color-bg-app)',
        borderTop: '1px solid var(--border-color)',
        borderBottom: '1px solid var(--border-color)',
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
            Why Choose Trip Planner?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{
              fontSize: '1.0625rem',
              color: 'var(--color-text-muted)',
              maxWidth: '560px',
              margin: '0 auto',
              fontWeight: 500,
              lineHeight: 1.6,
            }}
          >
            Everything you need to plan, organize, and enjoy your perfect trip — all in one place.
          </motion.p>
        </div>

        {/* Feature Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {FEATURES.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="card"
              style={{
                padding: '1.625rem',
                borderRadius: 'var(--radius-xl)',
                background: 'var(--color-bg-card)',
                border: '1px solid var(--border-color)',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '';
              }}
            >
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: 'var(--radius-md)',
                  background: feat.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1rem',
                }}
              >
                {feat.icon}
              </div>
              <h3
                style={{
                  fontSize: '1.0625rem',
                  fontWeight: 800,
                  color: 'var(--color-text-heading)',
                  fontFamily: 'var(--font-display)',
                  marginBottom: '0.5rem',
                }}
              >
                {feat.title}
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
