import { HeroSlider } from './HeroSlider';
import { heroSlides } from '@/data/heroSlides';

export function HeroSection() {
  return <HeroSlider slides={heroSlides} autoPlayInterval={6000} />;
}

