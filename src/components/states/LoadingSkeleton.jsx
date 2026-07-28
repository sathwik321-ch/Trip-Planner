import React from 'react';

export function LoadingSkeleton() {
  return (
    <div style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
      <div className="container" style={{ maxWidth: '1000px' }}>
        {/* Banner Skeleton */}
        <div
          className="card"
          style={{
            padding: '2rem',
            marginBottom: '2rem',
            borderRadius: 'var(--radius-xl)',
          }}
        >
          <div className="skeleton" style={{ width: '40%', height: '2rem', marginBottom: '1rem' }} />
          <div className="skeleton" style={{ width: '75%', height: '1.25rem', marginBottom: '1.5rem' }} />
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
            <div className="skeleton" style={{ height: '3.5rem', borderRadius: 'var(--radius-md)' }} />
            <div className="skeleton" style={{ height: '3.5rem', borderRadius: 'var(--radius-md)' }} />
            <div className="skeleton" style={{ height: '3.5rem', borderRadius: 'var(--radius-md)' }} />
            <div className="skeleton" style={{ height: '3.5rem', borderRadius: 'var(--radius-md)' }} />
          </div>
        </div>

        {/* 2-Column Overview Skeleton */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <div className="card" style={{ padding: '1.5rem', borderRadius: 'var(--radius-lg)' }}>
            <div className="skeleton" style={{ width: '50%', height: '1.5rem', marginBottom: '1rem' }} />
            <div className="skeleton" style={{ width: '100%', height: '1rem', marginBottom: '0.5rem' }} />
            <div className="skeleton" style={{ width: '80%', height: '1rem' }} />
          </div>

          <div className="card" style={{ padding: '1.5rem', borderRadius: 'var(--radius-lg)' }}>
            <div className="skeleton" style={{ width: '50%', height: '1.5rem', marginBottom: '1rem' }} />
            <div className="skeleton" style={{ width: '100%', height: '1rem', marginBottom: '0.5rem' }} />
            <div className="skeleton" style={{ width: '80%', height: '1rem' }} />
          </div>
        </div>

        {/* Day Cards Skeleton */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {[1, 2].map((i) => (
            <div key={i} className="card" style={{ padding: '1.5rem', borderRadius: 'var(--radius-lg)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div className="skeleton" style={{ width: '35%', height: '1.5rem' }} />
                <div className="skeleton" style={{ width: '15%', height: '1.25rem' }} />
              </div>
              <div className="skeleton" style={{ width: '100%', height: '4rem', borderRadius: 'var(--radius-md)', marginBottom: '0.75rem' }} />
              <div className="skeleton" style={{ width: '100%', height: '4rem', borderRadius: 'var(--radius-md)' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
