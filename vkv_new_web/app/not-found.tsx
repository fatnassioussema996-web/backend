import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <main>
      <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <h1 className="mb-4 text-6xl font-semibold">404</h1>
        <p className="mb-8 text-lg text-text-secondary">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Button href="/" variant="primary">
          Go home
        </Button>
      </Container>
    </main>
  );
}

