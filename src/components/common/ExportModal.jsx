import React, { useState } from 'react';
import { X, Copy, Check, Printer, Download, Share2, FileText } from 'lucide-react';

export function ExportModal({ isOpen, onClose, trip }) {
  const [copiedJson, setCopiedJson] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  if (!isOpen || !trip) return null;

  const jsonString = JSON.stringify(trip, null, 2);

  // Format clean markdown text summary for WhatsApp/Notes sharing
  const generateFormattedSummary = () => {
    let text = `✈️ ${trip.tripTitle}\n📍 Destination: ${trip.destination}\n📅 Duration: ${trip.duration}\n💰 Estimated Budget: ${trip.estimatedBudgetInRupees}\n\n📝 Summary:\n${trip.summary}\n\n`;

    trip.dailyItinerary.forEach((day) => {
      text += `--- DAY ${day.dayNumber}: ${day.title} ---\n`;
      ['morning', 'afternoon', 'evening'].forEach((slot) => {
        const list = day[slot] || [];
        if (list.length > 0) {
          text += `  [${slot.toUpperCase()}]\n`;
          list.forEach((act) => {
            text += `  • ${act.title} ${act.estimatedCostInRupees ? `(${act.estimatedCostInRupees})` : ''}\n`;
            if (act.description) text += `    - ${act.description}\n`;
          });
        }
      });
      text += `  🏨 Stay: ${day.hotel}\n\n`;
    });

    return text;
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(jsonString);
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2500);
  };

  const handleCopySummary = () => {
    const summaryText = generateFormattedSummary();
    navigator.clipboard.writeText(summaryText);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2500);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: trip.tripTitle,
          text: `Check out my ${trip.duration} itinerary to ${trip.destination}!`,
          url: window.location.href,
        });
      } catch (e) {
        handleCopySummary();
      }
    } else {
      handleCopySummary();
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${trip.destination.toLowerCase().replace(/[^a-z0-9]/g, '_')}_itinerary.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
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
      <div
        className="card"
        style={{
          width: '100%',
          maxWidth: '680px',
          padding: '2rem',
          borderRadius: 'var(--radius-xl)',
          background: 'var(--color-bg-card)',
          boxShadow: 'var(--shadow-xl)',
          maxHeight: '88vh',
          display: 'flex',
          flexDirection: 'column',
          border: '1px solid var(--border-color)',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--color-text-heading)', fontFamily: 'var(--font-display)' }}>
              Export & Share Itinerary
            </h3>
            <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>{trip.tripTitle}</span>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', padding: '0.4rem' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Action Buttons Bar */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.625rem', marginBottom: '1.25rem' }}>
          <button onClick={handleShare} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.8125rem' }}>
            <Share2 size={15} />
            <span>Share Trip</span>
          </button>

          <button onClick={handleCopySummary} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8125rem' }}>
            {copiedSummary ? <Check size={15} color="var(--color-success)" /> : <FileText size={15} />}
            <span>{copiedSummary ? 'Summary Copied!' : 'Copy Text Summary'}</span>
          </button>

          <button onClick={handleCopyJson} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8125rem' }}>
            {copiedJson ? <Check size={15} color="var(--color-success)" /> : <Copy size={15} />}
            <span>{copiedJson ? 'JSON Copied!' : 'Copy JSON'}</span>
          </button>

          <button onClick={handleDownload} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8125rem' }}>
            <Download size={15} />
            <span>Download .json</span>
          </button>

          <button onClick={handlePrint} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8125rem' }}>
            <Printer size={15} />
            <span>Export to PDF / Print</span>
          </button>
        </div>

        {/* Preview Code Panel */}
        <div style={{ flex: 1, overflowY: 'auto', background: 'var(--color-bg-app)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color-light)' }}>
          <pre style={{ fontSize: '0.8125rem', fontFamily: 'monospace', color: 'var(--color-text-body)', whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
            {generateFormattedSummary()}
          </pre>
        </div>
      </div>
    </div>
  );
}
