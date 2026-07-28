export interface DestinationCardData {
  id: string;
  name: string;
  country: string;
  image: string;
  defaultDays: number;
  defaultBudget: string;
  tag: string;
  description: string;
  prompt: string;
}

export const POPULAR_DESTINATIONS: DestinationCardData[] = [
  {
    id: 'goa',
    name: 'Goa',
    country: 'India',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=800&auto=format&fit=crop',
    defaultDays: 5,
    defaultBudget: '35000',
    tag: 'Coastal & Heritage',
    description: 'Sun-drenched beaches, 17th-century Portuguese churches, water sports & Goan seafood.',
    prompt: 'Plan a 5-day trip to Goa with a budget of ₹35,000 including heritage sites, watersports and beach cafes.',
  },
  {
    id: 'kerala',
    name: 'Kerala',
    country: 'India',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800&auto=format&fit=crop',
    defaultDays: 5,
    defaultBudget: '50000',
    tag: 'Backwaters & Spices',
    description: 'Misty tea gardens of Munnar, serene houseboat cruises in Alleppey & authentic Ayurveda.',
    prompt: 'Curate a 5-day soothing getaway to Munnar tea gardens and Alleppey backwaters in Kerala with ₹50,000 budget.',
  },
  {
    id: 'manali',
    name: 'Manali',
    country: 'India',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=800&auto=format&fit=crop',
    defaultDays: 7,
    defaultBudget: '45000',
    tag: 'Himalayan Escape',
    description: 'Solang Valley snow adventures, pine forests, Rohtang Pass, and wooden riverside cafes.',
    prompt: 'I want a 7-day mountain trip to Manali & Solang Valley with a budget of ₹45,000 for pine forest treks.',
  },
  {
    id: 'japan',
    name: 'Tokyo & Kyoto',
    country: 'Japan',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop',
    defaultDays: 10,
    defaultBudget: '150000',
    tag: 'Culture & Tech',
    description: 'Historic shrines, neon-lit Akihabara streets, bullet train rides & authentic ramen bars.',
    prompt: 'Design a 10-day cultural trip to Tokyo and Kyoto with a budget of ₹1,50,000.',
  },
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop',
    defaultDays: 6,
    defaultBudget: '75000',
    tag: 'Tropical Island',
    description: 'Ubud rice terraces, clifftop Uluwatu sunsets, volcano sunrise treks & luxury beach clubs.',
    prompt: 'Plan a 6-day tropical vacation to Bali with a budget of ₹75,000 covering Ubud and Seminyak.',
  },
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'UAE',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop',
    defaultDays: 5,
    defaultBudget: '90000',
    tag: 'Futuristic Luxury',
    description: 'Burj Khalifa observation deck, dune bashing desert safari, and luxury shopping centers.',
    prompt: 'Plan a 5-day trip to Dubai with a budget of ₹90,000 for desert safari, Burj Khalifa and Marina cruise.',
  },
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800&auto=format&fit=crop',
    defaultDays: 6,
    defaultBudget: '160000',
    tag: 'Romantic City',
    description: 'Eiffel Tower light shows, Louvre art galleries, Seine river cruises & French bakeries.',
    prompt: 'Create a 6-day romantic Paris & Versailles itinerary with a budget of ₹1,60,000.',
  },
  {
    id: 'switzerland',
    name: 'Swiss Alps',
    country: 'Switzerland',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=800&auto=format&fit=crop',
    defaultDays: 7,
    defaultBudget: '220000',
    tag: 'Alpine Wonderland',
    description: 'Panoramic glacier express train, Jungfraujoch top of Europe, and pristine Interlaken lakes.',
    prompt: 'Design a 7-day scenic train and mountain excursion across Interlaken & Lucerne in Switzerland with ₹2,20,000 budget.',
  },
];

export function getDestinationHeroImage(destinationStr: string): string {
  const destLower = destinationStr.toLowerCase();
  for (const dest of POPULAR_DESTINATIONS) {
    if (destLower.includes(dest.id) || destLower.includes(dest.name.toLowerCase())) {
      return dest.image;
    }
  }
  // Generic high-quality travel hero fallback
  return 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1200&auto=format&fit=crop';
}
