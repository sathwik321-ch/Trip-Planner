import React from 'react';
import { Compass, Move, CheckSquare, Wallet, NotebookPen } from 'lucide-react';

export function EmptyState() {
  const HIGHLIGHTS = [
    {
      icon: <Wallet size={20} color="var(--color-primary)" />,
      title: 'Smart Budget Breakdown',
      desc: 'All activities, transit, and dining options structured with estimated expenses.',
    },
    {
      icon: <Move size={20} color="var(--color-primary)" />,
      title: 'Drag & Drop Reordering',
      desc: 'Customize activity sequences easily with fluid drag-and-drop handles.',
    },
    {
      icon: <CheckSquare size={20} color="var(--color-primary)" />,
      title: 'Interactive Checklist',
      desc: 'Manage your packing items by category and track completion status.',
    },
    {
      icon: <NotebookPen size={20} color="var(--color-primary)" />,
      title: 'Personal Notes & Edits',
      desc: 'Add custom notes, delete unwanted activities, or insert new events.',
    },
  ];

  return (
    <div style={{ paddingTop: '3rem', paddingBottom: '5rem' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: 'var(--radius-lg)',
              background: 'var(--color-primary-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.25rem auto',
              color: 'var(--color-primary)',
            }}
          >
            <Compass size={32} />
          </div>
          <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', color: 'var(--color-text-heading)', fontFamily: 'var(--font-display)' }}>
            Ready to craft your custom travel plan?
          </h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', maxWidth: '520px', margin: '0 auto' }}>
            Enter your destination, budget, and travel preference in the hero form above to generate a bespoke structured itinerary.
          </p>
        </div>

        {/* Feature Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {HIGHLIGHTS.map((item, idx) => (
            <div
              key={idx}
              className="card card-hover"
              style={{
                padding: '1.5rem',
                borderRadius: 'var(--radius-lg)',
                background: 'var(--color-bg-card)',
                border: '1px solid var(--border-color)',
              }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--color-primary-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1rem',
                }}
              >
                {item.icon}
              </div>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.375rem', color: 'var(--color-text-heading)' }}>
                {item.title}
              </h4>
              <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', lineHeight: 1.5 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
