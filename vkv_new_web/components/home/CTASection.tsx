import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';

export function CTASection() {
  return (
    <Section id="contact">
      <Container className="py-12">
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-border bg-gradient-to-br from-white to-background-light px-6 py-8 text-center shadow-sm md:flex-row md:text-left">
          <div>
            <div className="text-xl font-semibold">Contact us</div>
            <div className="text-sm text-text-secondary">We&apos;ll respond within one business day.</div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact" variant="secondary">
              Contact us
            </Button>
            <Button 
              href="https://wa.me/37100000000" 
              variant="primary"
              className="bg-[#25D366] hover:opacity-95"
            >
              WhatsApp
            </Button>
            <Button 
              href="https://t.me/example" 
              variant="primary"
              className="bg-[#229ED9] hover:opacity-95"
            >
              Telegram
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}

