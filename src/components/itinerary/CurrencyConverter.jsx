import React, { useState } from 'react';
import { ArrowLeftRight, Coins } from 'lucide-react';
import { RATES, convertRupeesToCurrency } from '../../utils/currency';

export function CurrencyConverter({ budgetInRupees }) {
  const [targetCurrency, setTargetCurrency] = useState('USD');

  const convertedValue = convertRupeesToCurrency(budgetInRupees, targetCurrency);

  return (
    <div
      className="card card-hover"
      style={{
        padding: '1.5rem',
        borderRadius: 'var(--radius-xl)',
        background: 'var(--color-bg-card)',
        border: '1px solid var(--border-color)',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', background: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
              <Coins size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.125rem', color: 'var(--color-text-heading)', fontFamily: 'var(--font-display)' }}>Currency Converter</h3>
              <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Real-time conversion</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
          {['USD', 'EUR', 'JPY'].map((code) => (
            <button
              key={code}
              onClick={() => setTargetCurrency(code)}
              style={{
                flex: 1,
                padding: '0.45rem 0.5rem',
                borderRadius: 'var(--radius-md)',
                border: targetCurrency === code ? '1px solid var(--color-primary)' : '1px solid var(--border-color)',
                background: targetCurrency === code ? 'var(--color-primary-light)' : 'var(--color-bg-app)',
                color: targetCurrency === code ? 'var(--color-primary)' : 'var(--color-text-muted)',
                fontSize: '0.8125rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              {RATES[code].symbol} {code}
            </button>
          ))}
        </div>

        <div
          style={{
            padding: '1rem',
            background: 'var(--color-bg-app)',
            borderRadius: 'var(--radius-md)',
            textAlign: 'center',
            border: '1px solid var(--border-color-light)',
          }}
        >
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.25rem' }}>
            {budgetInRupees} in {targetCurrency}
          </span>
          <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-primary)' }}>
            {convertedValue}
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: 'var(--color-text-subtle)', marginTop: '1rem' }}>
        <ArrowLeftRight size={12} />
        <span>1 USD ≈ ₹83.3 • 1 EUR ≈ ₹90.9 • 100 JPY ≈ ₹54</span>
      </div>
    </div>
  );
}
