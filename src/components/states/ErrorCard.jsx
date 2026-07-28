import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, MapPin, AlertTriangle, Wifi, Edit3 } from 'lucide-react';

export function ErrorCard({ error, onRetry, onUseSample, onEditRequest }) {
  // Identify likely cause for polite hint
  const isNetwork = error && (error.includes('connection') || error.includes('reach') || error.includes('internet'));
  const isTimeout = error && error.includes('too long');

  return (
    <div className="container" style={{ maxWidth: '640px', paddingTop: '3rem', paddingBottom: '3rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="card"
        style={{
          padding: '2.5rem 2rem',
          borderRadius: 'var(--radius-xl)',
          background: 'var(--color-bg-card)',
          border: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow-lg)',
          textAlign: 'center',
        }}
      >
        {/* Icon */}
        <div
          style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            background: 'rgba(239, 68, 68, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem',
          }}
        >
          {isNetwork ? (
            <Wifi size={32} color="#ef4444" />
          ) : (
            <AlertTriangle size={32} color="#ef4444" />
          )}
        </div>

        {/* Heading */}
        <h2
          style={{
            fontSize: '1.5rem',
            fontWeight: 800,
            color: 'var(--color-text-heading)',
            fontFamily: 'var(--font-display)',
            marginBottom: '0.75rem',
          }}
        >
          We couldn't generate your itinerary
        </h2>

        {/* User-friendly message */}
        <p
          style={{
            fontSize: '1rem',
            color: 'var(--color-text-muted)',
            lineHeight: 1.65,
            marginBottom: '1.25rem',
            maxWidth: '440px',
            margin: '0 auto 1.25rem',
          }}
        >
          {error || "Something went wrong while planning your trip."}
        </p>

        {/* Possible causes explanation */}
        <div
          style={{
            padding: '0.875rem 1rem',
            background: 'var(--color-bg-app)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-color-light)',
            fontSize: '0.8125rem',
            color: 'var(--color-text-muted)',
            textAlign: 'left',
            marginBottom: '2rem',
            lineHeight: 1.6,
          }}
        >
          <p style={{ fontWeight: 700, color: 'var(--color-text-heading)', marginBottom: '0.4rem' }}>Possible reasons:</p>
          <ul style={{ paddingLeft: '1.25rem', margin: 0 }}>
            {isNetwork
              ? <li>Your internet connection may be unstable or offline.</li>
              : isTimeout
                ? <>
                    <li>The request took too long — this is usually temporary.</li>
                    <li>Try again in a few moments with a simpler destination.</li>
                  </>
                : <>
                    <li>High demand on our servers at this moment.</li>
                    <li>Your destination text may need to be more specific.</li>
                    <li>Temporary service interruption — usually resolves quickly.</li>
                  </>
            }
          </ul>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
          <button
            onClick={onRetry}
            className="btn btn-primary"
            style={{ padding: '0.65rem 1.5rem', fontSize: '0.9375rem' }}
          >
            <RefreshCw size={16} />
            <span>Retry</span>
          </button>

          <button
            onClick={onUseSample}
            className="btn btn-secondary"
            style={{ padding: '0.65rem 1.5rem', fontSize: '0.9375rem' }}
          >
            <MapPin size={16} />
            <span>Load Sample Trip</span>
          </button>

          {onEditRequest && (
            <button
              onClick={onEditRequest}
              className="btn btn-secondary"
              style={{ padding: '0.65rem 1.5rem', fontSize: '0.9375rem' }}
            >
              <Edit3 size={16} />
              <span>Edit Request</span>
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}

