import { notFound } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { FadeUp } from '@/components/animations/FadeUp';
import { Chip } from '@/components/ui/Chip';
import { Button } from '@/components/ui/Button';
import { Gallery } from '@/components/carports/Gallery';
import { PriceCard } from '@/components/carports/PriceCard';
import { Specifications } from '@/components/carports/Specifications';
import { Options } from '@/components/carports/Options';
import { getCarportBySlug } from '@/data/carports';

interface CarportPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CarportPageProps) {
  const { slug } = await params;
  const carport = getCarportBySlug(slug);

  if (!carport) {
    return {
      title: 'Carport not found — AeroLight',
    };
  }

  return {
    title: `${carport.title} — AeroLight`,
    description: carport.description || `Learn more about ${carport.title}`,
  };
}

export default async function CarportPage({ params }: CarportPageProps) {
  const { slug } = await params;
  const carport = getCarportBySlug(slug);

  if (!carport) {
    notFound();
  }

  // Gallery images (using carport image as main, adding placeholders for thumbnails)
  const galleryImages = [
    carport.image,
    'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1600&q=80',
    'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=1600&q=80',
  ];

  return (
    <main>
      <Section>
        <Container className="py-14 md:py-16">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <h1 className="text-4xl font-semibold">{carport.title}</h1>
              {carport.description && (
                <p className="text-text-secondary">{carport.description}</p>
              )}
            </div>
            {carport.features && carport.features.length > 0 && (
              <div className="hidden gap-2 md:flex">
                {carport.features.map((feature) => (
                  <Chip key={feature}>{feature}</Chip>
                ))}
              </div>
            )}
          </div>

          {/* Gallery */}
          <FadeUp>
            <Gallery images={galleryImages} />
          </FadeUp>

          {/* Price card */}
          {carport.price !== null && (
            <div className="mt-8">
              <PriceCard price={carport.price} />
            </div>
          )}

          {/* Specs & Options */}
          {carport.specifications && (
            <div className="mt-10 grid grid-cols-12 gap-8">
              <FadeUp>
                <div className="col-span-12 lg:col-span-7">
                  <Specifications specifications={carport.specifications} />
                </div>
              </FadeUp>
              {carport.options && carport.options.length > 0 && (
                <FadeUp delay={0.06}>
                  <div className="col-span-12 lg:col-span-5">
                    <Options options={carport.options} />
                  </div>
                </FadeUp>
              )}
            </div>
          )}

          {/* CTA */}
          <div className="mt-10">
            <div className="rounded-2xl border border-border bg-white shadow-[0_10px_30px_rgba(25,35,45,0.06)]">
              <div className="flex flex-col items-center justify-between gap-4 px-6 py-6 text-center md:flex-row md:text-left">
                <div>
                  <div className="text-lg font-semibold">Order this model</div>
                  <div className="text-sm text-text-secondary">
                    We&apos;ll confirm details and installation schedule.
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button href={`/order?model=${carport.slug}`} variant="primary">
                    Order
                  </Button>
                  <Button href="#docs" variant="secondary">
                    View documentation
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}

