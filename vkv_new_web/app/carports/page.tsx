import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { FadeUp } from '@/components/animations/FadeUp';
import { Stagger } from '@/components/animations/Stagger';
import { Chip } from '@/components/ui/Chip';
import { CarportCard } from '@/components/carports/CarportCard';
import { carports } from '@/data/carports';

export const metadata = {
  title: 'Carports — AeroLight',
  description: 'Select a carport model. Fixed price · VAT excl.',
};

export default function CarportsPage() {
  const filterChips = ['1 car', '2 cars', 'Metal roof', 'Poly', 'PV', 'EV', 'RAL 7016'];

  return (
    <main>
      <Section>
        <Container className="py-14 md:py-16">
          <FadeUp>
            <div className="mb-6 flex items-end justify-between">
              <div>
                <h1 className="text-4xl font-semibold">Carports</h1>
                <p className="text-text-secondary">Select a model. Fixed price · VAT excl.</p>
              </div>
              <div className="hidden gap-2 md:flex">
                {filterChips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-border bg-white px-3 py-1.5 text-xs text-text-secondary"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </FadeUp>
          <div className="grid grid-cols-12 gap-6">
            <Stagger baseDelay={0.04}>
              {carports.map((carport) => (
                <div
                  key={carport.id}
                  className="carport-card col-span-12 md:col-span-6 lg:col-span-4"
                >
                  <CarportCard carport={carport} />
                </div>
              ))}
            </Stagger>
          </div>
        </Container>
      </Section>
    </main>
  );
}


