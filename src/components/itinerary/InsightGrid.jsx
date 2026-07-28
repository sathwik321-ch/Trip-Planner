import React, { useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import { BudgetCard } from './BudgetCard';
import { WeatherCard } from './WeatherCard';
import { CurrencyConverter } from './CurrencyConverter';
import { TravelTipsModal } from '../common/TravelTipsModal';

export function InsightGrid({ trip }) {
  const [isTipsOpen, setIsTipsOpen] = useState(false);

  if (!trip) return null;

  return (
    <div style={{ marginBottom: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1.25rem', color: 'var(--color-text-heading)' }}>Trip Insights & Utilities</h3>
        <button
          onClick={() => setIsTipsOpen(true)}
          className="btn-secondary"
          style={{ padding: '0.35rem 0.75rem', fontSize: '0.8125rem', borderRadius: '999px' }}
        >
          <ShieldAlert size={14} color="var(--color-primary)" />
          <span>Emergency Contacts & Tips</span>
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.25rem',
        }}
      >
        <BudgetCard budgetInRupees={trip.estimatedBudgetInRupees} duration={trip.duration} />
        <WeatherCard weather={trip.weather} />
        <CurrencyConverter budgetInRupees={trip.estimatedBudgetInRupees} />
      </div>

      <TravelTipsModal
        isOpen={isTipsOpen}
        onClose={() => setIsTipsOpen(false)}
        destination={trip.destination}
      />
    </div>
  );
}
