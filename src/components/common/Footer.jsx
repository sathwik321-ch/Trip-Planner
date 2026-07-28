import React from 'react';
import { Plane } from 'lucide-react';

export function Footer() {
  return (
    <footer
      style={{
        marginTop: '6rem',
        padding: '3.5rem 0 2.5rem 0',
        background: 'var(--color-bg-card)',
        borderTop: '1px solid var(--border-color)',
        transition: 'var(--transition-theme)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '1.125rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--color-primary-gradient)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 10px rgba(59, 130, 246, 0.25)',
            }}
          >
            <Plane size={18} />
          </div>
          <span style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--color-text-heading)', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
            Trip Planner
          </span>
        </div>

        <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', maxWidth: '400px', fontWeight: 500 }}>
          Plan smarter. Travel better.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.25rem', fontSize: '0.84375rem', color: 'var(--color-text-subtle)', fontWeight: 600, marginTop: '0.5rem' }}>
          <a href="#privacy" onClick={(e) => e.preventDefault()} style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }}>Privacy</a>
          <span>•</span>
          <a href="#about" onClick={(e) => e.preventDefault()} style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }}>About</a>
          <span>•</span>
          <a href="#contact" onClick={(e) => e.preventDefault()} style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }}>Contact</a>
          <span>•</span>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }}>GitHub</a>
        </div>

        <div style={{ fontSize: '0.78125rem', color: 'var(--color-text-subtle)', marginTop: '0.5rem', opacity: 0.8 }}>
          © Copyright 2026 Trip Planner. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
