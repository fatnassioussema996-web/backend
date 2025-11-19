import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="h-8 w-28 rounded-md bg-border-metallic" aria-label="Logo" />
          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
            <Link href="/carports" className="text-sm text-text-secondary hover:text-text-primary">
              Carports
            </Link>
            <Link href="/carports/bin-shelters" className="text-sm text-text-secondary hover:text-text-primary">
              Bin Shelters
            </Link>
            <Link href="/#projects" className="text-sm text-text-secondary hover:text-text-primary">
              Projects
            </Link>
            <Link href="/contact" className="text-sm text-text-secondary hover:text-text-primary">
              Contact
            </Link>
          </nav>
        </div>
        <Button href="/contact" variant="primary" size="sm" className="hidden md:inline-flex">
          Get a quote
        </Button>
      </Container>
    </header>
  );
}


