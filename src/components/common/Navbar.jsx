import React from 'react';
import { Plane, Bookmark } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

export function Navbar({ theme, onToggleTheme, onOpenSavedDrawer, savedCount = 0 }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 99,
        background: 'var(--color-bg-glass)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--color-glass-border)',
        transition: 'var(--transition-theme)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '70px',
        }}
      >
        {/* Brand Logo */}
        <div
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--color-primary-gradient)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)',
            }}
          >
            <Plane size={20} />
          </div>
          <div>
            <span
              style={{
                fontSize: '1.25rem',
                fontWeight: 800,
                color: 'var(--color-text-heading)',
                fontFamily: 'var(--font-display)',
                letterSpacing: '-0.03em',
              }}
            >
              Trip Planner
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>
          <span
            onClick={() => scrollToSection('destinations-section')}
            style={{ cursor: 'pointer', transition: 'color 0.2s ease' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-primary)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-muted)')}
          >
            Destinations
          </span>
          <span
            onClick={() => scrollToSection('why-choose-section')}
            style={{ cursor: 'pointer', transition: 'color 0.2s ease' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-primary)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-muted)')}
          >
            Why Us
          </span>
          <span
            onClick={() => scrollToSection('travel-tips-section')}
            style={{ cursor: 'pointer', transition: 'color 0.2s ease' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-primary)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-muted)')}
          >
            Travel Tips
          </span>
          <span
            onClick={() => scrollToSection('faq-section')}
            style={{ cursor: 'pointer', transition: 'color 0.2s ease' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-primary)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-muted)')}
          >
            FAQ
          </span>
        </nav>

        {/* Right Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button
            onClick={onOpenSavedDrawer}
            className="btn-secondary"
            style={{
              padding: '0.45rem 0.85rem',
              borderRadius: '999px',
              fontSize: '0.8125rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
            }}
          >
            <Bookmark size={15} color="var(--color-primary)" />
            <span style={{ fontWeight: 600 }}>Saved</span>
            {savedCount > 0 && (
              <span
                style={{
                  fontSize: '0.75rem',
                  padding: '0.1rem 0.4rem',
                  borderRadius: '999px',
                  background: 'var(--color-primary)',
                  color: '#ffffff',
                  fontWeight: 700,
                }}
              >
                {savedCount}
              </span>
            )}
          </button>

          {/* Dark / Light Mode Toggle */}
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  );
}
