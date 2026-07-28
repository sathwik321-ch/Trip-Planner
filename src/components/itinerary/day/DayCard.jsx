import React, { useState } from 'react';
import { Droppable } from '@hello-pangea/dnd';
import { ChevronDown, ChevronUp, Hotel, Bus, Utensils, Plus, Sun, SunMedium, Moon } from 'lucide-react';
import { ActivityCard } from './ActivityCard';
import { PersonalNotes } from './PersonalNotes';

export function DayCard({
  day,
  onToggleComplete,
  onDeleteActivity,
  onOpenAddModal,
  onUpdateNotes,
}) {
  const [isExpanded, setIsExpanded] = useState(true);

  const renderSlot = (slotName, activities, label, icon) => (
    <div style={{ marginBottom: '1.25rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.625rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', fontSize: '0.8125rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {icon}
          <span>{label} ({activities.length})</span>
        </div>

        <button
          onClick={() => onOpenAddModal(day.dayNumber, slotName)}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--color-primary)',
            fontSize: '0.78125rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.2rem',
          }}
        >
          <Plus size={14} /> Add
        </button>
      </div>

      <Droppable droppableId={`day_${day.dayNumber}_slot_${slotName}`}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            style={{
              minHeight: '60px',
              padding: '0.5rem',
              borderRadius: 'var(--radius-md)',
              background: snapshot.isDraggingOver ? 'var(--color-primary-light)' : 'var(--color-bg-app)',
              border: snapshot.isDraggingOver
                ? '1px dashed var(--color-primary)'
                : '1px dashed var(--border-color)',
              transition: 'background-color 0.2s ease',
            }}
          >
            {activities.length === 0 ? (
              <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-subtle)', textAlign: 'center', padding: '1rem', fontStyle: 'italic' }}>
                No activities scheduled for {slotName}. Drag an activity here or click +Add.
              </p>
            ) : (
              activities.map((act, idx) => (
                <ActivityCard
                  key={act.id}
                  activity={act}
                  index={idx}
                  dayNumber={day.dayNumber}
                  onToggleComplete={onToggleComplete}
                  onDelete={onDeleteActivity}
                />
              ))
            )}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );

  return (
    <div
      className="card"
      style={{
        borderRadius: 'var(--radius-xl)',
        background: 'var(--color-bg-card)',
        border: '1px solid var(--border-color)',
        marginBottom: '1.5rem',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      {/* Day Header Bar */}
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        style={{
          padding: '1.25rem 1.5rem',
          background: 'var(--color-bg-card)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: isExpanded ? '1px solid var(--border-color-light)' : 'none',
          userSelect: 'none',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--color-primary-gradient)',
              color: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontFamily: 'var(--font-display)',
              lineHeight: 1,
              boxShadow: '0 4px 10px rgba(59, 130, 246, 0.3)',
            }}
          >
            <span style={{ fontSize: '0.625rem', textTransform: 'uppercase', opacity: 0.85 }}>DAY</span>
            <span style={{ fontSize: '1.125rem' }}>{day.dayNumber}</span>
          </div>

          <div>
            <h3 style={{ fontSize: '1.125rem', color: 'var(--color-text-heading)', marginBottom: '0.15rem', fontFamily: 'var(--font-display)' }}>
              {day.title}
            </h3>
            <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>
              {day.morning.length + day.afternoon.length + day.evening.length} Planned Activities
            </span>
          </div>
        </div>

        <button
          style={{
            background: 'var(--color-bg-app)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-sm)',
            padding: '0.35rem',
            color: 'var(--color-text-muted)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div style={{ padding: '1.5rem' }}>
          {/* Quick Info Bar: Hotel & Transit */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1rem',
              marginBottom: '1.5rem',
              padding: '0.875rem 1rem',
              background: 'var(--color-bg-app)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color-light)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
              <Hotel size={18} color="var(--color-primary)" />
              <div>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-muted)', display: 'block', textTransform: 'uppercase' }}>
                  Hotel Stay
                </span>
                <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-text-heading)' }}>
                  {day.hotel}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
              <Bus size={18} color="var(--color-primary)" />
              <div>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-muted)', display: 'block', textTransform: 'uppercase' }}>
                  Transit Advice
                </span>
                <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-text-heading)' }}>
                  {day.transport}
                </span>
              </div>
            </div>
          </div>

          {/* Activity Time Slots */}
          {renderSlot('morning', day.morning, 'Morning Activities', <Sun size={15} color="#f59e0b" />)}
          {renderSlot('afternoon', day.afternoon, 'Afternoon Activities', <SunMedium size={15} color="#3b82f6" />)}
          {renderSlot('evening', day.evening, 'Evening Activities', <Moon size={15} color="#8b5cf6" />)}

          {/* Food Suggestions */}
          {day.foodSuggestions && day.foodSuggestions.length > 0 && (
            <div style={{ marginBottom: '1.25rem' }}>
              <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.375rem', marginBottom: '0.5rem' }}>
                <Utensils size={14} color="var(--color-primary)" /> Food Highlights & Culinary Must-Trys:
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                {day.foodSuggestions.map((food, fIdx) => (
                  <span
                    key={fIdx}
                    style={{
                      fontSize: '0.78125rem',
                      padding: '0.25rem 0.65rem',
                      borderRadius: '999px',
                      background: 'rgba(249, 115, 22, 0.1)',
                      color: 'var(--color-text-heading)',
                      border: '1px solid rgba(249, 115, 22, 0.25)',
                      fontWeight: 600,
                    }}
                  >
                    🍲 {food}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Personal Notes */}
          <PersonalNotes
            notes={day.notes || ''}
            onUpdateNotes={(notes) => onUpdateNotes(day.dayNumber, notes)}
          />
        </div>
      )}
    </div>
  );
}
