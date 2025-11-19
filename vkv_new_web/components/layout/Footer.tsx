import Link from 'next/link';
import { Container } from '@/components/ui/Container';

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <Container className="grid grid-cols-12 gap-8 py-14">
        <div className="col-span-12 md:col-span-4">
          <div className="mb-3 h-8 w-28 rounded-md bg-border-metallic" aria-label="Logo" />
          <p className="max-w-xs text-sm text-text-secondary">
            Aluminium carports & bin shelters. Baltic & Nordic markets.
          </p>
        </div>
        <div className="col-span-6 md:col-span-2">
          <div className="mb-3 text-sm font-semibold">Products</div>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>
              <Link href="/carports" className="hover:text-text-primary">
                Carports
              </Link>
            </li>
            <li>
              <Link href="/carports/bin-shelters" className="hover:text-text-primary">
                Bin Shelters
              </Link>
            </li>
          </ul>
        </div>
        <div className="col-span-6 md:col-span-2">
          <div className="mb-3 text-sm font-semibold">Company</div>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>
              <Link href="/#projects" className="hover:text-text-primary">
                Projects
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-text-primary">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div className="col-span-12 md:col-span-4">
          <div className="mb-3 text-sm font-semibold">Get in touch</div>
          <div className="space-y-2 text-sm text-text-secondary">
            <div>+371 00000000</div>
            <div>info@example.com</div>
            <div>Riga, Latvia</div>
          </div>
        </div>
      </Container>
      <div className="border-t border-border py-5 text-center text-xs text-text-muted">
        © 2025 AeroLight
      </div>
    </footer>
  );
}


