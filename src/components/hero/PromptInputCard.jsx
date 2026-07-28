import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Coins, Calendar, Compass, MapPin, ArrowRight, Loader2, Wallet } from 'lucide-react';

const STYLES = ['Balanced', 'Relaxed', 'Adventure', 'Culture & Heritage', 'Luxury', 'Backpacker'];

export function PromptInputCard({ onGenerate, loading }) {
  const [prompt, setPrompt] = useState('');
  const [budget, setBudget] = useState('50000');
  const [days, setDays] = useState(5);
  const [style, setStyle] = useState('Balanced');
  const [inputError, setInputError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!prompt.trim()) {
      setInputError('Please enter your travel request or select a destination below.');
      return;
    }
    setInputError('');
    onGenerate({
      prompt: prompt.trim(),
      budgetInRupees: budget,
      durationDays: Number(days),
      travelStyle: style,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card"
      style={{
        padding: '2rem',
        width: '100%',
        boxShadow: 'var(--shadow-xl)',
      }}
    >
      <form onSubmit={handleSubmit}>
        {/* Destination Prompt Area */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label
            htmlFor="prompt-input"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.9375rem',
              fontWeight: 700,
              color: 'var(--color-text-heading)',
              marginBottom: '0.75rem',
            }}
          >
            <MapPin size={18} color="var(--color-primary)" />
            <span>Where would you like to travel?</span>
          </label>
          <div style={{ position: 'relative' }}>
            <textarea
              id="prompt-input"
              value={prompt}
              onChange={(e) => {
                setPrompt(e.target.value);
                if (inputError) setInputError('');
              }}
              placeholder='e.g., "5-day trip to Goa with beaches, water sports, and local seafood" or "7 days in Switzerland with scenic trains"'
              rows={3}
              style={{
                width: '100%',
                padding: '1rem 1.125rem',
                fontSize: '0.95rem',
                borderRadius: 'var(--radius-lg)',
                border: inputError ? '1.5px solid var(--color-error)' : '1px solid var(--border-color)',
                outline: 'none',
                fontFamily: 'inherit',
                resize: 'none',
                lineHeight: 1.6,
                background: 'var(--color-bg-card)',
                boxShadow: 'var(--shadow-xs)',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = 'var(--color-primary)';
                e.target.style.boxShadow = '0 0 0 4px var(--color-primary-ring)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = inputError ? 'var(--color-error)' : 'var(--border-color)';
                e.target.style.boxShadow = 'var(--shadow-xs)';
              }}
            />
          </div>
          {inputError && (
            <p style={{ color: 'var(--color-error)', fontSize: '0.8125rem', marginTop: '0.4rem', fontWeight: 500 }}>
              {inputError}
            </p>
          )}
        </div>

        {/* Controls Grid: Budget, Duration, Vibe */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '1rem',
            marginBottom: '1.75rem',
            padding: '1.125rem',
            background: 'var(--color-bg-card-subtle)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-color-light)',
          }}
        >
          {/* Budget Field */}
          <div>
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.8125rem',
                fontWeight: 700,
                color: 'var(--color-text-muted)',
                marginBottom: '0.5rem',
              }}
            >
              <Wallet size={14} color="var(--color-primary)" />
              Budget Limit (₹)
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                value={budget}
                onChange={(e) => setBudget(e.target.value.replace(/[^0-9]/g, ''))}
                placeholder="50000"
                style={{
                  width: '100%',
                  padding: '0.55rem 0.75rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  outline: 'none',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'var(--color-primary)';
                  e.target.style.boxShadow = '0 0 0 3px var(--color-primary-ring)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'var(--border-color)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
          </div>

          {/* Duration Field */}
          <div>
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.8125rem',
                fontWeight: 700,
                color: 'var(--color-text-muted)',
                marginBottom: '0.5rem',
              }}
            >
              <Calendar size={14} color="var(--color-primary)" />
              Duration
            </label>
            <select
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
              style={{
                width: '100%',
                padding: '0.55rem 0.75rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)',
                fontSize: '0.9rem',
                fontWeight: 600,
                outline: 'none',
                cursor: 'pointer',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = 'var(--color-primary)';
                e.target.style.boxShadow = '0 0 0 3px var(--color-primary-ring)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'var(--border-color)';
                e.target.style.boxShadow = 'none';
              }}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14].map((d) => (
                <option key={d} value={d}>
                  {d} {d === 1 ? 'Day' : 'Days'}
                </option>
              ))}
            </select>
          </div>

          {/* Travel Style Field */}
          <div>
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.8125rem',
                fontWeight: 700,
                color: 'var(--color-text-muted)',
                marginBottom: '0.5rem',
              }}
            >
              <Compass size={14} color="var(--color-primary)" />
              Travel Vibe
            </label>
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              style={{
                width: '100%',
                padding: '0.55rem 0.75rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)',
                fontSize: '0.9rem',
                fontWeight: 600,
                outline: 'none',
                cursor: 'pointer',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = 'var(--color-primary)';
                e.target.style.boxShadow = '0 0 0 3px var(--color-primary-ring)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'var(--border-color)';
                e.target.style.boxShadow = 'none';
              }}
            >
              {STYLES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Generate Button */}
        <div>
          <motion.button
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={{
              padding: '0.85rem 2rem',
              fontSize: '1rem',
              borderRadius: 'var(--radius-full)',
              width: '100%',
              gap: '0.625rem',
            }}
          >
            {loading ? (
              <>
                <Loader2 size={20} className="spin" style={{ animation: 'spin 1s linear infinite' }} />
                <span>Crafting Custom Itinerary...</span>
              </>
            ) : (
              <>
                <Sparkles size={20} />
                <span>Generate Itinerary</span>
                <ArrowRight size={18} />
              </>
            )}
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
}
