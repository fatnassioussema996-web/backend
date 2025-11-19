import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';

export const metadata = {
  title: 'Order — AeroLight',
  description: 'Order a carport or bin shelter model',
};

export default function OrderPage() {
  return (
    <main>
      <Section>
        <Container className="py-14 md:py-16">
          <div className="mx-auto max-w-2xl">
            <h1 className="mb-4 text-4xl font-semibold">Order</h1>
            <p className="mb-8 text-text-secondary">
              Order form will be implemented here.
            </p>
          </div>
        </Container>
      </Section>
    </main>
  );
}


