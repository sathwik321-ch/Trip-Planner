import React from 'react';
import { Wallet, ShieldCheck } from 'lucide-react';

export function BudgetCard({ budgetInRupees, duration }) {
  const parseNum = (val) => {
    if (!val) return 0;
    const clean = String(val).replace(/[^0-9]/g, '');
    return parseInt(clean, 10) || 0;
  };

  const total = parseNum(budgetInRupees);
  const daysNum = parseNum(duration) || 1;
  const perDay = Math.round(total / daysNum);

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
            background: 'var(--color-success-bg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-success)',
          }}
        >
          <Wallet size={20} />
        </div>
        <div>
          <h3 style={{ fontSize: '1.125rem', color: 'var(--color-text-heading)', fontFamily: 'var(--font-display)' }}>Budget Overview</h3>
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Estimated Spend Breakdown</span>
        </div>
      </div>

      <div style={{ padding: '1rem', background: 'var(--color-bg-app)', borderRadius: 'var(--radius-md)', marginBottom: '1rem', border: '1px solid var(--border-color-light)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.375rem' }}>
          <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>Total Trip Budget</span>
          <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-success)' }}>
            {budgetInRupees}
          </span>
        </div>
        {total > 0 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8125rem', color: 'var(--color-text-body)' }}>
            <span>Approx. Daily Average:</span>
            <span style={{ fontWeight: 700 }}>₹{perDay.toLocaleString('en-IN')}/day</span>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.8125rem', color: 'var(--color-text-muted)', lineHeight: 1.5 }}>
        <ShieldCheck size={16} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
        <span>Includes hotel stay, local transit, activities passes, and meal recommendations.</span>
      </div>
    </div>
  );
}
