import { Carport } from '@/types/carport';

export const carports: Carport[] = [
  {
    id: 'single-bay',
    title: 'Single‑bay (1 car)',
    slug: 'single-bay',
    price: 1000,
    image: 'https://images.unsplash.com/photo-1487956382158-bb926046304a?auto=format&fit=crop&w=1600&q=80',
    features: ['Snow/Wind', 'PV', 'EV'],
    specifications: {
      width: '3.6–6.0 m',
      depth: '5.0–6.5 m',
      snowLoad: 'Up to 3.5 kN/m²',
      windLoad: 'Up to 28 m/s',
      roof: 'Metal / Polycarbonate / PV',
      warranty: '10 years',
    },
  },
  {
    id: 'double-bay',
    title: 'Double‑bay (2 cars)',
    slug: 'double-bay',
    price: 2000,
    image: 'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1600&q=80',
    features: ['Snow/Wind', 'PV', 'EV'],
    specifications: {
      width: '6.0–8.0 m',
      depth: '5.0–6.5 m',
      snowLoad: 'Up to 3.5 kN/m²',
      windLoad: 'Up to 28 m/s',
      roof: 'Metal / Polycarbonate / PV',
      warranty: '10 years',
    },
  },
  {
    id: 'twin-post',
    title: 'Twin‑post premium',
    slug: 'twin-post',
    price: 3000,
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80',
    description: 'PV‑ready carport with hidden EV conduits.',
    features: ['PV‑ready', 'EV‑ready', 'RAL 7016'],
    specifications: {
      width: '3.6–6.0 m',
      depth: '5.0–6.5 m',
      snowLoad: 'Up to 3.5 kN/m²',
      windLoad: 'Up to 28 m/s',
      roof: 'Metal / Polycarbonate / PV',
      warranty: '10 years',
    },
    options: [
      { title: 'PV panels', description: 'kWp, orientation' },
      { title: 'EV charging', description: 'Up to 22 kW' },
      { title: 'Roof type', description: 'Metal/Poly' },
      { title: 'Color', description: 'RAL 7016' },
    ],
  },
  {
    id: 'solar-carport',
    title: 'Solar carport (PV)',
    slug: 'solar-carport',
    price: null,
    image: 'https://images.unsplash.com/photo-1612103265535-030fa3dadd9c?auto=format&fit=crop&w=1600&q=80',
    features: ['PV', 'Snow/Wind'],
  },
  {
    id: 'ev-ready',
    title: 'EV‑ready',
    slug: 'ev-ready',
    price: null,
    image: 'https://images.unsplash.com/photo-1622025437955-1dbf5b74940f?auto=format&fit=crop&w=1600&q=80',
    features: ['EV', 'Snow/Wind'],
  },
  {
    id: 'bin-shelters',
    title: 'Bin Shelters',
    slug: 'bin-shelters',
    price: null,
    image: 'https://images.unsplash.com/photo-1524169358666-79f22534bc6e?auto=format&fit=crop&w=1600&q=80',
    description: 'Cladding options, security & ventilation',
  },
];

export function getCarportBySlug(slug: string): Carport | undefined {
  return carports.find((c) => c.slug === slug);
}

export function getFeaturedCarports(): Carport[] {
  return carports.filter((c) => ['single-bay', 'double-bay', 'twin-post', 'bin-shelters'].includes(c.id));
}


