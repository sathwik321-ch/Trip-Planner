import React from 'react';
import { motion } from 'framer-motion';
import { Plane, MapPin, Sparkles, Sun, Compass, Cloud } from 'lucide-react';

export function HeroIllustration() {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: '440px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Background Soft Blur Glow Orbs */}
      <div
        style={{
          position: 'absolute',
          width: '340px',
          height: '340px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, rgba(139, 92, 246, 0.1) 50%, rgba(59, 130, 246, 0) 70%)',
          filter: 'blur(50px)',
          zIndex: 0,
        }}
      />

      {/* World Map & Dashed Flight Arc SVG */}
      <svg
        viewBox="0 0 500 400"
        style={{
          width: '100%',
          maxWidth: '480px',
          height: 'auto',
          overflow: 'visible',
          zIndex: 1,
        }}
      >
        <defs>
          <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.25" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {/* World Map Dot Pattern Background */}
        <g opacity="0.15">
          <circle cx="100" cy="120" r="3" fill="var(--color-primary)" />
          <circle cx="140" cy="100" r="2" fill="var(--color-primary)" />
          <circle cx="200" cy="150" r="4" fill="var(--color-primary)" />
          <circle cx="280" cy="110" r="3" fill="var(--color-primary)" />
          <circle cx="360" cy="140" r="3" fill="var(--color-primary)" />
          <circle cx="420" cy="100" r="4" fill="var(--color-primary)" />
          <circle cx="120" cy="220" r="2" fill="var(--color-primary)" />
          <circle cx="320" cy="260" r="3" fill="var(--color-primary)" />
          <circle cx="400" cy="240" r="2" fill="var(--color-primary)" />
        </g>

        {/* Flight Curved Dashed Path */}
        <path
          d="M 60 320 Q 250 40 440 320"
          fill="none"
          stroke="url(#arcGrad)"
          strokeWidth="3.5"
          strokeDasharray="6 6"
        />

        {/* Animated Flying Airplane along path */}
        <motion.g
          animate={{
            x: [0, 380, 0],
            y: [0, -220, 0],
            rotate: [15, -10, 15],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <g transform="translate(60, 320)">
            <circle r="20" fill="#3b82f6" opacity="0.25" />
            <circle r="13" fill="#3b82f6" />
            <Plane size={16} color="#ffffff" style={{ transform: 'translate(-8px, -8px)' }} />
          </g>
        </motion.g>
      </svg>

      {/* Floating Decorative Cloud 1 */}
      <motion.div
        animate={{ x: [-10, 10, -10] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '8%',
          right: '15%',
          opacity: 0.4,
          color: 'var(--color-primary)',
          zIndex: 1,
        }}
      >
        <Cloud size={32} />
      </motion.div>

      {/* Floating Decorative Cloud 2 */}
      <motion.div
        animate={{ x: [10, -10, 10] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          bottom: '12%',
          left: '10%',
          opacity: 0.3,
          color: 'var(--color-primary)',
          zIndex: 1,
        }}
      >
        <Cloud size={24} />
      </motion.div>

      {/* Floating Card 1: Paris */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="glass-card"
        style={{
          position: 'absolute',
          top: '12%',
          left: '4%',
          padding: '0.75rem 1.125rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          boxShadow: 'var(--shadow-md)',
          zIndex: 2,
        }}
      >
        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <MapPin size={18} color="var(--color-primary)" />
        </div>
        <div>
          <span style={{ fontSize: '0.84375rem', fontWeight: 700, color: 'var(--color-text-heading)', display: 'block' }}>
            Paris, France
          </span>
          <span style={{ fontSize: '0.71875rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>6 Days • Romantic Getaway</span>
        </div>
      </motion.div>

      {/* Floating Card 2: Goa */}
      <motion.div
        animate={{ y: [0, 14, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="glass-card"
        style={{
          position: 'absolute',
          bottom: '18%',
          right: '4%',
          padding: '0.75rem 1.125rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          boxShadow: 'var(--shadow-md)',
          zIndex: 2,
        }}
      >
        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--color-success-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Sun size={18} color="var(--color-success)" />
        </div>
        <div>
          <span style={{ fontSize: '0.84375rem', fontWeight: 700, color: 'var(--color-text-heading)', display: 'block' }}>
            Goa Beaches
          </span>
          <span style={{ fontSize: '0.71875rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>Coastal Escape & Water Sports</span>
        </div>
      </motion.div>

      {/* Floating Card 3: Smart Route Planning */}
      <motion.div
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="glass-card"
        style={{
          position: 'absolute',
          top: '56%',
          left: '26%',
          padding: '0.65rem 1rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          boxShadow: 'var(--shadow-lg)',
          zIndex: 2,
        }}
      >
        <Sparkles size={16} color="#8b5cf6" />
        <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--color-text-heading)' }}>
          Smart Route Planning
        </span>
      </motion.div>
    </div>
  );
}
