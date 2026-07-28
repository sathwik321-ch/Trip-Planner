import React, { useState } from 'react';
import { CheckSquare, Square, Plus, Trash2 } from 'lucide-react';

const CATEGORIES = ['All', 'Essentials', 'Clothing', 'Electronics', 'Documents', 'Miscellaneous'];

export function PackingListCard({ packingList = [], onToggleItem, onAddItem, onDeleteItem }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [newItemText, setNewItemText] = useState('');
  const [newItemCategory, setNewItemCategory] = useState('Essentials');

  const filteredItems = packingList.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  );

  const packedCount = packingList.filter((item) => item.packed).length;
  const totalCount = packingList.length;
  const progressPercent = totalCount > 0 ? Math.round((packedCount / totalCount) * 100) : 0;

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newItemText.trim()) return;
    onAddItem(newItemText.trim(), newItemCategory);
    setNewItemText('');
  };

  return (
    <div
      className="card"
      style={{
        padding: '1.75rem',
        borderRadius: 'var(--radius-xl)',
        background: 'var(--color-bg-card)',
        border: '1px solid var(--border-color)',
        marginBottom: '2rem',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
        <div>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--color-text-heading)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-display)' }}>
            <CheckSquare size={22} color="var(--color-primary)" /> Packing Checklist
          </h3>
          <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>
            Track your essentials before departure
          </span>
        </div>

        {/* Progress Bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: '130px', height: '8px', background: 'var(--color-bg-card-subtle)', borderRadius: '999px', overflow: 'hidden' }}>
            <div
              style={{
                width: `${progressPercent}%`,
                height: '100%',
                background: 'var(--color-primary-gradient)',
                transition: 'width 0.3s ease',
                borderRadius: '999px',
              }}
            />
          </div>
          <span style={{ fontSize: '0.84375rem', fontWeight: 700, color: 'var(--color-primary)' }}>
            {progressPercent}% ({packedCount}/{totalCount})
          </span>
        </div>
      </div>

      {/* Category Filter Chips */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem' }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '999px',
              border: activeCategory === cat ? '1px solid var(--color-primary)' : '1px solid var(--border-color)',
              background: activeCategory === cat ? 'var(--color-primary-light)' : 'var(--color-bg-app)',
              color: activeCategory === cat ? 'var(--color-primary)' : 'var(--color-text-muted)',
              fontSize: '0.8125rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Add Item Form */}
      <form onSubmit={handleAdd} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
        <input
          type="text"
          value={newItemText}
          onChange={(e) => setNewItemText(e.target.value)}
          placeholder="Add custom packing item (e.g. Passport, Power Bank)..."
          style={{
            flex: 1,
            padding: '0.55rem 0.85rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-color)',
            fontSize: '0.875rem',
            outline: 'none',
            background: 'var(--color-bg-card)',
          }}
        />
        <select
          value={newItemCategory}
          onChange={(e) => setNewItemCategory(e.target.value)}
          style={{
            padding: '0.55rem 0.75rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-color)',
            fontSize: '0.8125rem',
            background: 'var(--color-bg-card)',
            fontWeight: 600,
          }}
        >
          {CATEGORIES.filter((c) => c !== 'All').map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <button type="submit" className="btn btn-primary" style={{ padding: '0.55rem 1.125rem' }}>
          <Plus size={16} />
          <span>Add</span>
        </button>
      </form>

      {/* Item List */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '0.75rem' }}>
        {filteredItems.length === 0 ? (
          <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', fontStyle: 'italic' }}>
            No items found in this category.
          </p>
        ) : (
          filteredItems.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.65rem 0.875rem',
                borderRadius: 'var(--radius-md)',
                background: item.packed ? 'var(--color-bg-card-subtle)' : 'var(--color-bg-app)',
                border: '1px solid var(--border-color-light)',
                transition: 'all 0.2s ease',
              }}
            >
              <div
                onClick={() => onToggleItem(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.625rem',
                  cursor: 'pointer',
                  userSelect: 'none',
                  flex: 1,
                }}
              >
                {item.packed ? (
                  <CheckSquare size={18} color="var(--color-success)" />
                ) : (
                  <Square size={18} color="var(--color-text-subtle)" />
                )}
                <span
                  style={{
                    fontSize: '0.875rem',
                    textDecoration: item.packed ? 'line-through' : 'none',
                    color: item.packed ? 'var(--color-text-subtle)' : 'var(--color-text-heading)',
                    fontWeight: item.packed ? 400 : 500,
                  }}
                >
                  {item.item}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span
                  style={{
                    fontSize: '0.7rem',
                    padding: '0.15rem 0.45rem',
                    borderRadius: '4px',
                    background: 'var(--color-bg-card)',
                    color: 'var(--color-text-muted)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  {item.category}
                </span>
                <button
                  onClick={() => onDeleteItem(item.id)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--color-text-subtle)',
                    cursor: 'pointer',
                    padding: '0.2rem',
                  }}
                  title="Delete item"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
