import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { processSteps } from '@/data/process';

export function ProcessSection() {
  return (
    <Section>
      <Container className="py-14 md:py-16">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-3xl font-semibold tracking-[0.01em]">Process</h2>
        </div>
        <div className="grid grid-cols-12 gap-6">
          {processSteps.map((step) => (
            <div 
              key={step.step} 
              className="process-step col-span-12 sm:col-span-6 lg:col-span-3"
            >
              <Link href="#" className="group relative block overflow-hidden rounded-2xl bg-white">
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent" />
                <div className="absolute left-4 top-4 rounded bg-white/85 px-2 py-1 text-[11px] text-text-primary backdrop-blur">
                  Step {step.step}
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-base font-semibold text-white">{step.title}</div>
                  <div className="text-sm text-white/85">{step.description}</div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}


