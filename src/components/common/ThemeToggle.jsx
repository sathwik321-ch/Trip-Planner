import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle({ theme, onToggle }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onToggle}
      className="btn-secondary"
      style={{
        padding: '0.45rem 0.85rem',
        borderRadius: '999px',
        fontSize: '0.8125rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.4rem',
        border: '1px solid var(--border-color)',
        cursor: 'pointer',
      }}
      title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} mode`}
    >
      <motion.div
        initial={false}
        animate={{ rotate: theme === 'dark' ? 180 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {theme === 'dark' ? (
          <Moon size={16} color="#60a5fa" />
        ) : (
          <Sun size={16} color="#f59e0b" />
        )}
      </motion.div>
      <span style={{ fontWeight: 600, fontSize: '0.78125rem', color: 'var(--color-text-heading)' }}>
        {theme === 'dark' ? 'Dark' : 'Light'}
      </span>
    </motion.button>
  );
}
