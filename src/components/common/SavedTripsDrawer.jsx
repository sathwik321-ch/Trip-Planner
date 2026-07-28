import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bookmark, MapPin, Calendar, Trash2, ArrowRight } from 'lucide-react';

export function SavedTripsDrawer({ isOpen, onClose, savedTrips = [], onLoadTrip, onDeleteTrip }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(15, 23, 42, 0.4)',
              backdropFilter: 'blur(4px)',
              zIndex: 9998,
            }}
          />

          {/* Drawer container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: '100%',
              maxWidth: '420px',
              background: 'var(--color-bg-card)',
              borderLeft: '1px solid var(--border-color)',
              boxShadow: 'var(--shadow-xl)',
              zIndex: 9999,
              display: 'flex',
              flexDirection: 'column',
              padding: '1.5rem',
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color-light)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                <Bookmark size={20} color="var(--color-primary)" />
                <h3 style={{ fontSize: '1.25rem', color: 'var(--color-text-heading)' }}>Saved Itineraries</h3>
              </div>
              <button
                onClick={onClose}
                style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Content List */}
            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {savedTrips.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--color-text-muted)' }}>
                  <Bookmark size={36} style={{ opacity: 0.3, marginBottom: '0.75rem' }} />
                  <p style={{ fontSize: '0.9375rem', fontWeight: 500 }}>No saved trips yet.</p>
                  <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-subtle)' }}>
                    Generated trips will automatically appear here for quick access.
                  </span>
                </div>
              ) : (
                savedTrips.map((trip) => (
                  <div
                    key={trip.id}
                    className="card-hover"
                    style={{
                      padding: '1rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--color-bg-app)',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                      <h4 style={{ fontSize: '0.9375rem', color: 'var(--color-text-heading)' }}>
                        {trip.tripTitle}
                      </h4>
                      <button
                        onClick={() => onDeleteTrip(trip.id)}
                        style={{ background: 'transparent', border: 'none', color: 'var(--color-text-subtle)', cursor: 'pointer' }}
                        title="Remove saved trip"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.75rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                        <MapPin size={12} color="var(--color-primary)" /> {trip.destination}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                        <Calendar size={12} /> {trip.duration}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        onLoadTrip(trip);
                        onClose();
                      }}
                      className="btn btn-primary"
                      style={{ width: '100%', padding: '0.4rem', fontSize: '0.8125rem' }}
                    >
                      <span>Load Itinerary</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
