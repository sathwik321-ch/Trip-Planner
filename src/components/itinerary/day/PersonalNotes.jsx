import React, { useState } from 'react';
import { NotebookPen, Edit2, Check } from 'lucide-react';

export function PersonalNotes({ notes = '', onUpdateNotes }) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempNotes, setTempNotes] = useState(notes);

  const handleSave = () => {
    onUpdateNotes(tempNotes);
    setIsEditing(false);
  };

  return (
    <div
      style={{
        marginTop: '1.25rem',
        padding: '1rem',
        borderRadius: 'var(--radius-md)',
        background: 'var(--color-bg-app)',
        border: '1px dashed var(--border-color)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
          <NotebookPen size={14} color="var(--color-primary)" /> Personal Notes & Reminders
        </span>

        {!isEditing ? (
          <button
            onClick={() => {
              setTempNotes(notes);
              setIsEditing(true);
            }}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--color-primary)',
              fontSize: '0.75rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
            }}
          >
            <Edit2 size={12} /> Edit
          </button>
        ) : (
          <button
            onClick={handleSave}
            style={{
              background: 'var(--color-primary)',
              border: 'none',
              color: '#ffffff',
              fontSize: '0.75rem',
              fontWeight: 600,
              padding: '0.2rem 0.5rem',
              borderRadius: 'var(--radius-sm)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
            }}
          >
            <Check size={12} /> Save
          </button>
        )}
      </div>

      {isEditing ? (
        <textarea
          value={tempNotes}
          onChange={(e) => setTempNotes(e.target.value)}
          placeholder="Add your personal notes for this day (e.g. Flight PNR, cab booking ref, restaurant reservation time)..."
          rows={2}
          style={{
            width: '100%',
            padding: '0.5rem',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-color)',
            fontSize: '0.8125rem',
            fontFamily: 'inherit',
            resize: 'vertical',
            outline: 'none',
          }}
        />
      ) : (
        <p style={{ fontSize: '0.8125rem', color: notes ? 'var(--color-text-body)' : 'var(--color-text-subtle)', fontStyle: notes ? 'normal' : 'italic' }}>
          {notes || 'No personal notes added yet. Click edit to add reminders or flight/hotel confirmation details.'}
        </p>
      )}
    </div>
  );
}
