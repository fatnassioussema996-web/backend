import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { Button } from '@/components/ui/Button';
import { featuredModels } from '@/data/featuredModels';
import { formatPrice } from '@/lib/format';

export function FeaturedModelsSection() {
  return (
    <Section id="featured">
      <Container className="py-14 md:py-16">
        <div className="mb-6">
          <h2 className="text-3xl font-semibold tracking-[0.01em] mb-2">Featured models</h2>
          <p className="text-text-secondary">Fixed-price carports, VAT excl.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
          {featuredModels.map((model) => (
            <div 
              key={model.id} 
              className="model-card h-full"
            >
              <Card className="overflow-hidden flex flex-col h-full">
                {/* Image */}
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={model.image}
                    alt={model.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1440px) 33vw, 25vw"
                  />
                </div>

                {/* Content */}
                <div className="py-6 px-5">
                  {/* Title */}
                  <h3 className="text-base font-semibold text-text-primary mb-1">
                    {model.title}
                  </h3>
                  
                  {/* Subtitle */}
                  <p className="text-sm text-text-secondary mb-4">
                    {model.subtitle}
                  </p>

                  {/* Divider */}
                  <div className="border-t border-border mb-4" />

                  {/* Price */}
                  <div className="text-base font-semibold text-text-primary mb-4">
                    From {formatPrice(model.price)}
                  </div>

                  {/* Chips */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {model.chips.map((chip, index) => (
                      <Chip key={index}>{chip}</Chip>
                    ))}
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex gap-2">
                    <Button
                      href={`/carports/${model.slug}`}
                      variant="secondary"
                      size="sm"
                      className="flex-1"
                    >
                      View details
                    </Button>
                    <Button
                      href={`/order?model=${model.slug}`}
                      variant="primary"
                      size="sm"
                      className="flex-1"
                    >
                      Order
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}


