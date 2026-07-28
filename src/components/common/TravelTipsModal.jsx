import React from 'react';
import { X, ShieldAlert, PhoneCall, FileText, Lock, Globe } from 'lucide-react';

export function TravelTipsModal({ isOpen, onClose, destination }) {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(15, 23, 42, 0.5)',
        backdropFilter: 'blur(4px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
      }}
    >
      <div
        className="card"
        style={{
          width: '100%',
          maxWidth: '520px',
          padding: '1.75rem',
          borderRadius: 'var(--radius-xl)',
          background: 'var(--color-bg-card)',
          boxShadow: 'var(--shadow-xl)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
            <ShieldAlert size={22} color="var(--color-primary)" />
            <h3 style={{ fontSize: '1.25rem', color: 'var(--color-text-heading)' }}>
              Travel Tips & Emergency Contacts
            </h3>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }}
          >
            <X size={20} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.875rem' }}>
          {/* Emergency Numbers */}
          <div style={{ padding: '1rem', background: 'var(--color-bg-app)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
            <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--color-text-heading)', display: 'flex', alignItems: 'center', gap: '0.375rem', marginBottom: '0.5rem' }}>
              <PhoneCall size={15} color="var(--color-error)" /> Emergency Numbers ({destination || 'Destination'})
            </span>
            <ul style={{ listStyle: 'none', paddingLeft: 0, color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
              <li>• Tourist Police & General Helpline: <strong>112 / 100</strong></li>
              <li>• Medical Ambulance: <strong>108</strong></li>
              <li>• Indian Consular & Passport Emergency Helpline: <strong>+91-11-2467-6555</strong></li>
            </ul>
          </div>

          {/* Essential Travel Guidelines */}
          <div style={{ padding: '1rem', background: 'var(--color-bg-app)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
            <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--color-text-heading)', display: 'flex', alignItems: 'center', gap: '0.375rem', marginBottom: '0.5rem' }}>
              <FileText size={15} color="var(--color-primary)" /> Document Safety & Checklists
            </span>
            <ul style={{ listStyle: 'none', paddingLeft: 0, color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
              <li>• Keep digital backups of Government ID, Passport, & Visa on Google Drive or iCloud.</li>
              <li>• Save hotel offline address & cab app details before landing.</li>
              <li>• Keep international credit/debit cards enabled for overseas usage.</li>
            </ul>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
          <button onClick={onClose} className="btn btn-primary">
            Understood
          </button>
        </div>
      </div>
    </div>
  );
}
