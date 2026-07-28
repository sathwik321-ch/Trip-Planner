import React from 'react';
import { MapPin, Calendar, IndianRupee, Sun, Download, Share2, Sparkles } from 'lucide-react';

export function TripOverviewCard({ trip, onOpenExport }) {
  if (!trip) return null;

  return (
    <div
      className="card"
      style={{
        padding: '2rem',
        borderRadius: 'var(--radius-xl)',
        background: '#ffffff',
        border: '1px solid var(--border-color)',
        boxShadow: 'var(--shadow-md)',
        marginBottom: '2rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative accent top bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: 'linear-gradient(90deg, var(--color-primary) 0%, #60a5fa 100%)',
        }}
      />

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1.5rem', marginBottom: '1.25rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <span className="badge badge-primary">
              <Sparkles size={12} /> AI Curated Itinerary
            </span>
            <span className="badge badge-neutral">
              <MapPin size={12} color="var(--color-primary)" /> {trip.destination}
            </span>
          </div>

          <h2 style={{ fontSize: '1.75rem', color: 'var(--color-text-heading)', marginBottom: '0.5rem' }}>
            {trip.tripTitle}
          </h2>

          <p style={{ fontSize: '1rem', color: 'var(--color-text-muted)', maxWidth: '750px', lineHeight: 1.6 }}>
            {trip.summary}
          </p>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '0.625rem' }}>
          <button
            onClick={onOpenExport}
            className="btn btn-secondary"
            style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
          >
            <Download size={15} />
            <span>Export & Share</span>
          </button>
        </div>
      </div>

      {/* Overview Stat Badges */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '1rem',
          paddingTop: '1.25rem',
          borderTop: '1px solid var(--border-color-light)',
        }}
      >
        {/* Duration */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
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
            <Calendar size={20} />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block', fontWeight: 500 }}>
              Duration
            </span>
            <span style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--color-text-heading)' }}>
              {trip.duration}
            </span>
          </div>
        </div>

        {/* Estimated Budget in ₹ */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--color-success-bg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-success)',
            }}
          >
            <IndianRupee size={20} />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block', fontWeight: 500 }}>
              Estimated Budget
            </span>
            <span style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--color-text-heading)' }}>
              {trip.estimatedBudgetInRupees}
            </span>
          </div>
        </div>

        {/* Best Season */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--color-warning-bg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-warning)',
            }}
          >
            <Sun size={20} />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block', fontWeight: 500 }}>
              Best Season
            </span>
            <span style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--color-text-heading)' }}>
              {trip.bestSeason}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
