import { HeroSection } from '@/components/home/HeroSection';
import { DualTilesSection } from '@/components/home/DualTilesSection';
import { BenefitsSection } from '@/components/home/BenefitsSection';
import { FeaturedModelsSection } from '@/components/home/FeaturedModelsSection';
import { ProjectsSection } from '@/components/home/ProjectsSection';
import { ProcessSection } from '@/components/home/ProcessSection';
import { CTASection } from '@/components/home/CTASection';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <DualTilesSection />
      <BenefitsSection />
      <FeaturedModelsSection />
      <ProjectsSection />
      <ProcessSection />
      <CTASection />
    </main>
  );
}


