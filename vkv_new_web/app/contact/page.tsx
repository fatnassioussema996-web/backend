import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';

export const metadata = {
  title: 'Contact — AeroLight',
  description: 'Contact us for inquiries about carports and bin shelters',
};

export default function ContactPage() {
  return (
    <main>
      <Section>
        <Container className="py-14 md:py-16">
          <div className="mx-auto max-w-2xl">
            <h1 className="mb-4 text-4xl font-semibold">Contact us</h1>
            <p className="mb-8 text-text-secondary">
              Contact form will be implemented here.
            </p>
          </div>
        </Container>
      </Section>
    </main>
  );
}


