import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Wallet, Download, Bookmark, CheckCircle2, Map } from 'lucide-react';
import { getDestinationHeroImage } from '../../utils/destinationImages';

export function TripBannerHeader({ trip, onOpenExport, onSaveTrip, isSaved, onOpenMap }) {
  if (!trip) return null;

  const bgImage = getDestinationHeroImage(trip.destination);

  // Calculate overall trip completion percentage
  let totalActs = 0;
  let completedActs = 0;

  trip.dailyItinerary.forEach((day) => {
    ['morning', 'afternoon', 'evening'].forEach((slot) => {
      const list = day[slot] || [];
      totalActs += list.length;
      completedActs += list.filter((a) => a.completed).length;
    });
  });

  const completionPercent = totalActs > 0 ? Math.round((completedActs / totalActs) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="card"
      style={{
        borderRadius: 'var(--radius-xl)',
        overflow: 'hidden',
        border: '1px solid var(--border-color)',
        marginBottom: '2rem',
        boxShadow: 'var(--shadow-lg)',
        position: 'relative',
        background: 'var(--color-bg-card)',
      }}
    >
      {/* Banner Photo */}
      <div
        style={{
          height: '290px',
          width: '100%',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <img
          src={bgImage}
          alt={trip.destination}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(15,23,42,0.25) 0%, rgba(15,23,42,0.88) 100%)',
          }}
        />

        {/* Top Actions */}
        <div style={{ position: 'absolute', top: '20px', left: '20px', right: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <span
            style={{
              fontSize: '0.8125rem',
              fontWeight: 700,
              padding: '0.4rem 0.9rem',
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.92)',
              backdropFilter: 'blur(8px)',
              color: '#0f172a',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              boxShadow: 'var(--shadow-xs)',
            }}
          >
            <MapPin size={14} color="#3b82f6" /> {trip.destination}
          </span>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {onOpenMap && (
              <button
                onClick={onOpenMap}
                className="btn btn-secondary"
                style={{
                  padding: '0.45rem 0.85rem',
                  fontSize: '0.8125rem',
                  borderRadius: '999px',
                  background: 'rgba(255, 255, 255, 0.92)',
                  color: '#0f172a',
                  border: 'none',
                }}
              >
                <Map size={14} color="#3b82f6" />
                <span>Map View</span>
              </button>
            )}

            <button
              onClick={() => onSaveTrip(trip)}
              className="btn btn-secondary"
              style={{
                padding: '0.45rem 0.85rem',
                fontSize: '0.8125rem',
                borderRadius: '999px',
                background: isSaved ? 'var(--color-primary)' : 'rgba(255, 255, 255, 0.92)',
                color: isSaved ? '#ffffff' : '#0f172a',
                border: 'none',
              }}
            >
              <Bookmark size={14} />
              <span>{isSaved ? 'Saved' : 'Save Trip'}</span>
            </button>

            <button
              onClick={onOpenExport}
              className="btn btn-primary"
              style={{ padding: '0.45rem 0.95rem', fontSize: '0.8125rem', borderRadius: '999px' }}
            >
              <Download size={14} />
              <span>Export & Share</span>
            </button>
          </div>
        </div>

        {/* Bottom Banner Title */}
        <div style={{ position: 'absolute', bottom: '20px', left: '24px', right: '24px', color: '#ffffff' }}>
          <h1
            style={{
              fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
              fontWeight: 800,
              color: '#ffffff',
              lineHeight: 1.15,
              marginBottom: '0.5rem',
              fontFamily: 'var(--font-display)',
            }}
          >
            {trip.tripTitle}
          </h1>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'center', fontSize: '0.875rem', opacity: 0.95 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 600 }}>
              <Calendar size={15} /> {trip.duration}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#60a5fa', fontWeight: 700 }}>
              <Wallet size={15} /> {trip.estimatedBudgetInRupees}
            </span>
          </div>
        </div>
      </div>

      {/* Summary & Overall Trip Completion Bar */}
      <div style={{ padding: '1.5rem', background: 'var(--color-bg-card)' }}>
        <p style={{ fontSize: '1rem', color: 'var(--color-text-body)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
          {trip.summary}
        </p>

        {/* Progress Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '0.875rem 1.125rem',
            background: 'var(--color-bg-app)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-color-light)',
          }}
        >
          <CheckCircle2 size={22} color="var(--color-primary)" />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', fontWeight: 700, marginBottom: '0.35rem' }}>
              <span style={{ color: 'var(--color-text-heading)' }}>Overall Trip Progress</span>
              <span style={{ color: 'var(--color-primary)' }}>
                {completionPercent}% ({completedActs}/{totalActs} Activities Done)
              </span>
            </div>
            <div style={{ height: '7px', background: 'var(--color-bg-card-subtle)', borderRadius: '999px', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${completionPercent}%`,
                  height: '100%',
                  background: 'var(--color-primary-gradient)',
                  transition: 'width 0.3s ease',
                  borderRadius: '999px',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
