import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Wallet, Heart, Star, Cloud, Sun, Snowflake } from 'lucide-react';

const POPULAR_DESTINATIONS = [
  {
    id: 'goa',
    name: 'Goa',
    country: 'India',
    flag: '🇮🇳',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=800&auto=format&fit=crop',
    defaultDays: 5,
    defaultBudget: '35000',
    tag: 'Coastal & Heritage',
    description: 'Sun-drenched beaches, Portuguese churches, water sports & Goan seafood.',
    prompt: 'Plan a 5-day trip to Goa with a budget of ₹35,000 including heritage sites, watersports and beach cafes.',
    rating: 4.8,
    weather: '🌤 29°C',
    weatherIcon: 'sun',
  },
  {
    id: 'kerala',
    name: 'Kerala',
    country: 'India',
    flag: '🇮🇳',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800&auto=format&fit=crop',
    defaultDays: 5,
    defaultBudget: '50000',
    tag: 'Backwaters & Spices',
    description: 'Misty tea gardens, serene houseboat cruises & authentic Ayurveda.',
    prompt: 'Curate a 5-day soothing getaway to Munnar tea gardens and Alleppey backwaters in Kerala with ₹50,000 budget.',
    rating: 4.9,
    weather: '🌧 26°C',
    weatherIcon: 'cloud',
  },
  {
    id: 'manali',
    name: 'Manali',
    country: 'India',
    flag: '🇮🇳',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=800&auto=format&fit=crop',
    defaultDays: 7,
    defaultBudget: '45000',
    tag: 'Himalayan Escape',
    description: 'Snow adventures, pine forests, Rohtang Pass & riverside cafes.',
    prompt: 'I want a 7-day mountain trip to Manali & Solang Valley with a budget of ₹45,000 for pine forest treks.',
    rating: 4.7,
    weather: '❄️ 12°C',
    weatherIcon: 'snow',
  },
  {
    id: 'japan',
    name: 'Tokyo & Kyoto',
    country: 'Japan',
    flag: '🇯🇵',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop',
    defaultDays: 10,
    defaultBudget: '150000',
    tag: 'Culture & Tech',
    description: 'Historic shrines, bullet train rides, neon-lit Akihabara & ramen.',
    prompt: 'Design a 10-day cultural trip to Tokyo and Kyoto with a budget of ₹1,50,000.',
    rating: 4.9,
    weather: '🌸 18°C',
    weatherIcon: 'sun',
  },
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    flag: '🇮🇩',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop',
    defaultDays: 6,
    defaultBudget: '75000',
    tag: 'Tropical Island',
    description: 'Rice terraces, clifftop sunsets, volcano treks & luxury beach clubs.',
    prompt: 'Plan a 6-day tropical vacation to Bali with a budget of ₹75,000 covering Ubud and Seminyak.',
    rating: 4.8,
    weather: '☀️ 31°C',
    weatherIcon: 'sun',
  },
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'UAE',
    flag: '🇦🇪',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop',
    defaultDays: 5,
    defaultBudget: '90000',
    tag: 'Futuristic Luxury',
    description: 'Burj Khalifa, dune bashing desert safari & luxury shopping malls.',
    prompt: 'Plan a 5-day trip to Dubai with a budget of ₹90,000 for desert safari, Burj Khalifa and Marina cruise.',
    rating: 4.7,
    weather: '☀️ 38°C',
    weatherIcon: 'sun',
  },
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    flag: '🇫🇷',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800&auto=format&fit=crop',
    defaultDays: 6,
    defaultBudget: '160000',
    tag: 'Romantic City',
    description: 'Eiffel Tower, Louvre galleries, Seine cruises & French bakeries.',
    prompt: 'Create a 6-day romantic Paris & Versailles itinerary with a budget of ₹1,60,000.',
    rating: 4.9,
    weather: '⛅ 20°C',
    weatherIcon: 'cloud',
  },
  {
    id: 'switzerland',
    name: 'Swiss Alps',
    country: 'Switzerland',
    flag: '🇨🇭',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=800&auto=format&fit=crop',
    defaultDays: 7,
    defaultBudget: '220000',
    tag: 'Alpine Wonderland',
    description: 'Glacier express train, Jungfraujoch summit & pristine Interlaken lakes.',
    prompt: 'Design a 7-day scenic train and mountain excursion across Interlaken & Lucerne in Switzerland with ₹2,20,000 budget.',
    rating: 4.9,
    weather: '❄️ 10°C',
    weatherIcon: 'snow',
  },
];

function DestinationCard({ dest, onSelectDestination }) {
  const [isFavorited, setIsFavorited] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleCardClick = (e) => {
    // Don't trigger if heart was clicked
    if (e.target.closest('[data-heart]')) return;
    onSelectDestination(dest);
  };

  const WeatherIcon = () => {
    if (dest.weatherIcon === 'snow') return <Snowflake size={11} />;
    if (dest.weatherIcon === 'cloud') return <Cloud size={11} />;
    return <Sun size={11} />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
      style={{
        borderRadius: 'var(--radius-xl)',
        overflow: 'hidden',
        cursor: 'pointer',
        border: '1px solid var(--border-color)',
        background: 'var(--color-bg-card)',
        boxShadow: isHovered ? 'var(--shadow-xl)' : 'var(--shadow-sm)',
        transform: isHovered ? 'translateY(-6px) scale(1.015)' : 'translateY(0) scale(1)',
        transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease',
        position: 'relative',
      }}
    >
      {/* Photo */}
      <div style={{ position: 'relative', height: '190px', overflow: 'hidden' }}>
        <img
          src={dest.image}
          alt={dest.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: isHovered ? 'scale(1.08)' : 'scale(1)',
            transition: 'transform 0.5s ease',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(15,23,42,0.1) 0%, rgba(15,23,42,0.55) 100%)',
          }}
        />

        {/* Flag + Country Top Left */}
        <span
          style={{
            position: 'absolute',
            top: '10px',
            left: '10px',
            fontSize: '0.75rem',
            fontWeight: 700,
            background: 'rgba(255,255,255,0.92)',
            backdropFilter: 'blur(6px)',
            borderRadius: '999px',
            padding: '0.2rem 0.55rem',
            color: '#0f172a',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem',
          }}
        >
          {dest.flag} {dest.country}
        </span>

        {/* Heart Favorite */}
        <button
          data-heart="true"
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorited(!isFavorited);
          }}
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            background: 'rgba(255,255,255,0.92)',
            backdropFilter: 'blur(6px)',
            border: 'none',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'transform 0.2s ease',
            transform: isFavorited ? 'scale(1.15)' : 'scale(1)',
          }}
          title={isFavorited ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={15} fill={isFavorited ? '#ef4444' : 'none'} color={isFavorited ? '#ef4444' : '#64748b'} />
        </button>

        {/* Weather Chip — bottom left over image */}
        <span
          style={{
            position: 'absolute',
            bottom: '10px',
            left: '10px',
            fontSize: '0.71875rem',
            fontWeight: 700,
            background: 'rgba(255,255,255,0.92)',
            backdropFilter: 'blur(6px)',
            borderRadius: '999px',
            padding: '0.2rem 0.6rem',
            color: '#0f172a',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem',
          }}
        >
          <WeatherIcon /> {dest.weather}
        </span>

        {/* Rating — bottom right */}
        <span
          style={{
            position: 'absolute',
            bottom: '10px',
            right: '10px',
            fontSize: '0.71875rem',
            fontWeight: 700,
            background: 'rgba(255,255,255,0.92)',
            backdropFilter: 'blur(6px)',
            borderRadius: '999px',
            padding: '0.2rem 0.55rem',
            color: '#0f172a',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
          }}
        >
          <Star size={11} fill="#f59e0b" color="#f59e0b" /> {dest.rating}
        </span>
      </div>

      {/* Card Body */}
      <div style={{ padding: '1rem 1.125rem 1.125rem' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
          <h3
            style={{
              fontSize: '1.0625rem',
              fontWeight: 800,
              color: 'var(--color-text-heading)',
              fontFamily: 'var(--font-display)',
              lineHeight: 1.2,
            }}
          >
            {dest.name}
          </h3>
          <span
            style={{
              fontSize: '0.6875rem',
              fontWeight: 700,
              padding: '0.2rem 0.5rem',
              borderRadius: '4px',
              background: 'var(--color-primary-light)',
              color: 'var(--color-primary)',
              whiteSpace: 'nowrap',
              flexShrink: 0,
              marginLeft: '0.5rem',
            }}
          >
            {dest.tag}
          </span>
        </div>

        <p
          style={{
            fontSize: '0.8125rem',
            color: 'var(--color-text-muted)',
            lineHeight: 1.5,
            marginBottom: '0.875rem',
          }}
        >
          {dest.description}
        </p>

        {/* Duration & Budget Row */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              fontSize: '0.75rem',
              fontWeight: 700,
              padding: '0.2rem 0.6rem',
              borderRadius: '999px',
              background: 'var(--color-bg-app)',
              border: '1px solid var(--border-color-light)',
              color: 'var(--color-text-heading)',
            }}
          >
            <Calendar size={11} color="var(--color-primary)" />
            {dest.defaultDays} Days
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              fontSize: '0.75rem',
              fontWeight: 700,
              padding: '0.2rem 0.6rem',
              borderRadius: '999px',
              background: 'var(--color-success-bg)',
              border: '1px solid var(--border-color-light)',
              color: 'var(--color-success)',
            }}
          >
            <Wallet size={11} />
            ₹{parseInt(dest.defaultBudget).toLocaleString('en-IN')}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export function DestinationGrid({ onSelectDestination }) {
  return (
    <section id="destinations-section" style={{ paddingTop: '4rem', paddingBottom: '2rem', transition: 'var(--transition-theme)' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2
            style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              fontWeight: 800,
              color: 'var(--color-text-heading)',
              fontFamily: 'var(--font-display)',
              letterSpacing: '-0.02em',
              marginBottom: '0.625rem',
            }}
          >
            Popular Destinations
          </h2>
          <p style={{ fontSize: '1.0625rem', color: 'var(--color-text-muted)', maxWidth: '520px', margin: '0 auto', fontWeight: 500 }}>
            Click any destination to instantly plan your trip with personalized itinerary details.
          </p>
        </div>

        {/* Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(268px, 1fr))',
            gap: '1.375rem',
          }}
        >
          {POPULAR_DESTINATIONS.map((dest) => (
            <DestinationCard key={dest.id} dest={dest} onSelectDestination={onSelectDestination} />
          ))}
        </div>
      </div>
    </section>
  );
}

export { POPULAR_DESTINATIONS };
