import { HeroSlide } from '@/types/hero';

export const heroSlides: HeroSlide[] = [
  {
    id: 'slide-1',
    image: '/slide_1.webp',
    title: 'Aluminium carports',
    description: 'Light, strong, PV-ready',
    primaryCTA: {
      label: 'Order now',
      href: '/order',
    },
    secondaryCTA: {
      label: 'Learn more',
      href: '/carports',
    },
  },
  {
    id: 'slide-2',
    image: '/slide_2.webp',
    title: 'PV-ready structures',
    description: 'Engineered for Nordic snow & wind',
    primaryCTA: {
      label: 'View models',
      href: '/carports',
    },
    secondaryCTA: {
      label: 'Contact us',
      href: '/contact',
    },
  },
  {
    id: 'slide-3',
    image: '/slide_3.webp',
    title: '10-year warranty',
    description: 'Premium quality, reliable service',
    primaryCTA: {
      label: 'Get a quote',
      href: '/contact',
    },
    secondaryCTA: {
      label: 'View projects',
      href: '/#projects',
    },
  },
];

