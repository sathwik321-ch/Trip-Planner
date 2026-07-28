import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Navigation, Compass, ExternalLink } from 'lucide-react';

export function MapPreviewModal({ isOpen, onClose, destination, dailyItinerary = [] }) {
  if (!isOpen) return null;

  const places = dailyItinerary.flatMap((day) =>
    ['morning', 'afternoon', 'evening'].flatMap((slot) =>
      (day[slot] || []).map((act) => ({
        day: day.dayNumber,
        title: act.title,
        slot,
      }))
    )
  );

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destination)}`;

  return (
    <AnimatePresence>
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(15, 23, 42, 0.6)',
          backdropFilter: 'blur(8px)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem',
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="card"
          style={{
            width: '100%',
            maxWidth: '780px',
            padding: '2rem',
            borderRadius: 'var(--radius-xl)',
            background: 'var(--color-bg-card)',
            boxShadow: 'var(--shadow-xl)',
            maxHeight: '90vh',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Modal Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--color-primary-light)',
                  color: 'var(--color-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Compass size={20} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--color-text-heading)', fontFamily: 'var(--font-display)' }}>
                  Interactive Destination Map
                </h3>
                <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>{destination} Landmark Preview</span>
              </div>
            </div>

            <button
              onClick={onClose}
              style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', padding: '0.4rem' }}
            >
              <X size={20} />
            </button>
          </div>

          {/* Map Visual Container */}
          <div
            style={{
              position: 'relative',
              height: '300px',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              background: 'var(--color-bg-app)',
              border: '1px solid var(--border-color)',
              marginBottom: '1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Embedded Google Maps iFrame preview */}
            <iframe
              title="Destination Map"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'contrast(1.05) saturate(1.1)' }}
              loading="lazy"
              allowFullScreen
              src={`https://maps.google.com/maps?q=${encodeURIComponent(destination)}&t=&z=12&ie=UTF8&iwloc=&output=embed`}
            />
          </div>

          {/* Places Landmark List */}
          <div style={{ flex: 1, overflowY: 'auto', marginBottom: '1.25rem' }}>
            <span style={{ fontSize: '0.84375rem', fontWeight: 700, color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.625rem' }}>
              Key Itinerary Landmarks ({places.length})
            </span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0.625rem' }}>
              {places.slice(0, 8).map((place, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '0.6rem 0.85rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--color-bg-app)',
                    border: '1px solid var(--border-color-light)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '0.8125rem',
                  }}
                >
                  <MapPin size={14} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                  <span style={{ fontWeight: 600, color: 'var(--color-text-heading)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {place.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ fontSize: '0.875rem', padding: '0.55rem 1.25rem' }}
            >
              <Navigation size={16} />
              <span>Open in Google Maps</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
