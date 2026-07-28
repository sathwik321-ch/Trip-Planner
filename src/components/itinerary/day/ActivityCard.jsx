import React, { useState } from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { motion } from 'framer-motion';
import {
  GripVertical,
  CheckCircle2,
  Circle,
  Trash2,
  Heart,
  Utensils,
  Hotel,
  Bus,
  Camera,
  ShoppingBag,
  Trees,
  Wine,
  Wallet,
} from 'lucide-react';

export function ActivityCard({ activity, index, dayNumber, onToggleComplete, onDelete }) {
  const [isFavorite, setIsFavorite] = useState(false);

  // Helper to detect category icon based on title / description
  const getActivityCategoryIcon = (titleStr = '', descStr = '') => {
    const text = `${titleStr} ${descStr}`.toLowerCase();
    if (text.includes('food') || text.includes('lunch') || text.includes('dinner') || text.includes('breakfast') || text.includes('curry') || text.includes('restaurant') || text.includes('cafe')) {
      return { icon: <Utensils size={13} color="#f97316" />, label: 'Food & Dining', bg: 'rgba(249, 115, 22, 0.12)', color: 'var(--color-text-heading)' };
    }
    if (text.includes('hotel') || text.includes('resort') || text.includes('stay') || text.includes('check-in')) {
      return { icon: <Hotel size={13} color="#3b82f6" />, label: 'Stay', bg: 'rgba(59, 130, 246, 0.12)', color: 'var(--color-text-heading)' };
    }
    if (text.includes('cab') || text.includes('bus') || text.includes('scooter') || text.includes('flight') || text.includes('metro') || text.includes('train')) {
      return { icon: <Bus size={13} color="#06b6d4" />, label: 'Transport', bg: 'rgba(6, 182, 212, 0.12)', color: 'var(--color-text-heading)' };
    }
    if (text.includes('market') || text.includes('souvenir') || text.includes('shopping') || text.includes('bazaar')) {
      return { icon: <ShoppingBag size={13} color="#ec4899" />, label: 'Shopping', bg: 'rgba(236, 72, 153, 0.12)', color: 'var(--color-text-heading)' };
    }
    if (text.includes('beach') || text.includes('mountain') || text.includes('forest') || text.includes('garden') || text.includes('trail')) {
      return { icon: <Trees size={13} color="#10b981" />, label: 'Nature', bg: 'rgba(16, 185, 129, 0.12)', color: 'var(--color-text-heading)' };
    }
    if (text.includes('bar') || text.includes('night') || text.includes('pub') || text.includes('party') || text.includes('club')) {
      return { icon: <Wine size={13} color="#8b5cf6" />, label: 'Nightlife', bg: 'rgba(139, 92, 246, 0.12)', color: 'var(--color-text-heading)' };
    }
    // Default Sightseeing
    return { icon: <Camera size={13} color="#6366f1" />, label: 'Sightseeing', bg: 'rgba(99, 102, 241, 0.12)', color: 'var(--color-text-heading)' };
  };

  const category = getActivityCategoryIcon(activity.title, activity.description);

  return (
    <Draggable draggableId={activity.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.75rem',
            padding: '1rem',
            borderRadius: 'var(--radius-md)',
            background: snapshot.isDragging
              ? 'var(--color-primary-light)'
              : 'var(--color-bg-card)',
            border: snapshot.isDragging
              ? '1px solid var(--color-primary)'
              : '1px solid var(--border-color)',
            boxShadow: snapshot.isDragging ? 'var(--shadow-lg)' : 'var(--shadow-xs)',
            marginBottom: '0.75rem',
            transition: 'background-color 0.2s ease, box-shadow 0.2s ease',
            opacity: activity.completed ? 0.75 : 1,
            ...provided.draggableProps.style,
          }}
        >
          {/* Drag Handle */}
          <div
            {...provided.dragHandleProps}
            style={{
              paddingTop: '2px',
              color: 'var(--color-text-subtle)',
              cursor: 'grab',
              display: 'flex',
              alignItems: 'center',
            }}
            title="Drag to reorder activity"
          >
            <GripVertical size={18} />
          </div>

          {/* Completion Checkbox Button */}
          <button
            onClick={() => onToggleComplete(dayNumber, activity.id)}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              paddingTop: '2px',
              color: activity.completed ? 'var(--color-success)' : 'var(--color-text-subtle)',
              transition: 'transform 0.2s ease',
            }}
            title={activity.completed ? 'Mark incomplete' : 'Mark completed'}
          >
            {activity.completed ? (
              <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
                <CheckCircle2 size={20} />
              </motion.div>
            ) : (
              <Circle size={20} />
            )}
          </button>

          {/* Main Activity Details */}
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span
                  style={{
                    fontSize: '0.9375rem',
                    fontWeight: 600,
                    color: activity.completed ? 'var(--color-text-subtle)' : 'var(--color-text-heading)',
                    textDecoration: activity.completed ? 'line-through' : 'none',
                    transition: 'color 0.2s ease',
                  }}
                >
                  {activity.title}
                </span>

                {/* Category Badge */}
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    fontSize: '0.71875rem',
                    fontWeight: 600,
                    padding: '0.15rem 0.5rem',
                    borderRadius: '4px',
                    background: category.bg,
                    color: category.color,
                    border: '1px solid var(--border-color-light)',
                  }}
                >
                  {category.icon}
                  {category.label}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {/* Cost Tag */}
                {activity.estimatedCostInRupees && (
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      padding: '0.15rem 0.5rem',
                      borderRadius: '999px',
                      background: 'var(--color-success-bg)',
                      color: 'var(--color-success)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.2rem',
                    }}
                  >
                    <Wallet size={11} />
                    {String(activity.estimatedCostInRupees).replace(/₹/g, '₹')}
                  </span>
                )}

                {/* Favorite Heart Toggle */}
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    color: isFavorite ? '#ef4444' : 'var(--color-text-subtle)',
                    padding: '0.2rem',
                    transition: 'transform 0.2s ease',
                  }}
                  title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                >
                  <motion.div whileTap={{ scale: 1.3 }}>
                    <Heart size={16} fill={isFavorite ? '#ef4444' : 'none'} />
                  </motion.div>
                </button>
              </div>
            </div>

            {activity.description && (
              <p
                style={{
                  fontSize: '0.84375rem',
                  color: activity.completed ? 'var(--color-text-subtle)' : 'var(--color-text-muted)',
                  lineHeight: 1.5,
                }}
              >
                {activity.description}
              </p>
            )}
          </div>

          {/* Delete Action */}
          <button
            onClick={() => onDelete(dayNumber, activity.id)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--color-text-subtle)',
              cursor: 'pointer',
              padding: '0.25rem',
              borderRadius: 'var(--radius-sm)',
            }}
            title="Delete activity"
          >
            <Trash2 size={16} />
          </button>
        </div>
      )}
    </Draggable>
  );
}
