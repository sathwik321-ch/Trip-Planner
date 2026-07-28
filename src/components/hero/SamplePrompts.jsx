import React from 'react';
import { Sparkles, MapPin } from 'lucide-react';

const SAMPLES = [
  {
    title: '5-Day Goa Beach & Heritage',
    prompt: 'Plan a 5-day trip to Goa with a budget of ₹35,000 including heritage sites and beach spots.',
    budget: '35,000',
    days: 5,
    tag: 'Coastal Vibe',
  },
  {
    title: '7-Day Himalayan Escape (Manali)',
    prompt: 'I want a 7-day serene mountain trip to Manali & Solang Valley with a budget of ₹45,000.',
    budget: '45,000',
    days: 7,
    tag: 'Mountains',
  },
  {
    title: '5-Day Kerala Backwaters',
    prompt: 'Curate a 5-day soothing getaway to Munnar and Alleppey backwaters in Kerala with ₹50,000 budget.',
    budget: '50,000',
    days: 5,
    tag: 'Nature',
  },
  {
    title: '10-Day Japan Expedition',
    prompt: 'Design a 10-day cultural trip to Tokyo and Kyoto with a budget of ₹1,50,000.',
    budget: '1,50,000',
    days: 10,
    tag: 'International',
  },
];

export function SamplePrompts({ onSelectSample }) {
  return (
    <div style={{ marginTop: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
        <Sparkles size={16} color="var(--color-primary)" />
        <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>
          Popular Ideas (Click to try):
        </span>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.625rem' }}>
        {SAMPLES.map((s, idx) => (
          <button
            key={idx}
            onClick={() => onSelectSample(s)}
            className="card-hover"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 0.875rem',
              borderRadius: 'var(--radius-md)',
              background: '#ffffff',
              border: '1px solid var(--border-color)',
              fontSize: '0.8125rem',
              fontWeight: 500,
              color: 'var(--color-text-body)',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.2s ease',
            }}
          >
            <MapPin size={14} color="var(--color-primary)" />
            <span>{s.title}</span>
            <span
              style={{
                fontSize: '0.75rem',
                padding: '0.15rem 0.4rem',
                borderRadius: '999px',
                background: 'var(--color-primary-light)',
                color: 'var(--color-primary)',
                fontWeight: 600,
              }}
            >
              ₹{s.budget}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
