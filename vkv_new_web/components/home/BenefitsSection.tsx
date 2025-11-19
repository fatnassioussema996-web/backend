import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Stagger } from '@/components/animations/Stagger';
import { benefits } from '@/data/benefits';

export function BenefitsSection() {
  return (
    <Section>
      <Container className="py-14 md:py-16">
        <div className="mb-6">
          <h2 className="text-3xl font-semibold tracking-[0.01em] mb-2">Engineered for Nordic conditions</h2>
          <p className="text-text-secondary">Four core features built into every structure.</p>
        </div>
        <div className="grid grid-cols-12 gap-6">
          <Stagger baseDelay={0.04}>
            {benefits.map((benefit) => (
              <div 
                key={benefit.title} 
                className="benefit-card col-span-12 sm:col-span-6 lg:col-span-3"
              >
                <Card>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <Image
                      src={benefit.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  <div className="p-5">
                    <div className="text-base font-semibold">{benefit.title}</div>
                    <div className="text-sm text-text-secondary">{benefit.description}</div>
                  </div>
                </Card>
              </div>
            ))}
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}


