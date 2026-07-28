import React from 'react';
import { CloudSun, Thermometer, Info } from 'lucide-react';

export function WeatherCard({ weather }) {
  if (!weather) return null;

  return (
    <div
      className="card card-hover"
      style={{
        padding: '1.5rem',
        borderRadius: 'var(--radius-xl)',
        background: 'var(--color-bg-card)',
        border: '1px solid var(--border-color)',
        height: '100%',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--color-primary-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-primary)',
          }}
        >
          <CloudSun size={20} />
        </div>
        <div>
          <h3 style={{ fontSize: '1.125rem', color: 'var(--color-text-heading)', fontFamily: 'var(--font-display)' }}>Weather Forecast</h3>
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Seasonal Climate & Advisory</span>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1rem',
          background: 'var(--color-bg-app)',
          borderRadius: 'var(--radius-md)',
          marginBottom: '1rem',
          border: '1px solid var(--border-color-light)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
          <Thermometer size={20} color="var(--color-primary)" />
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>Expected Temp</span>
            <span style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--color-text-heading)' }}>
              {weather.temperature}
            </span>
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>Condition</span>
          <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-primary)' }}>
            {weather.condition}
          </span>
        </div>
      </div>

      {weather.advisory && (
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.8125rem', color: 'var(--color-text-muted)', lineHeight: 1.5 }}>
          <Info size={16} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <span>{weather.advisory}</span>
        </div>
      )}
    </div>
  );
}
