import Image from 'next/image';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { Carport } from '@/types/carport';
import { formatPrice } from '@/lib/format';
import { LEAD_TIME, INSTALL_TIME } from '@/lib/constants';

interface CarportCardProps {
  carport: Carport;
}

export function CarportCard({ carport }: CarportCardProps) {
  return (
    <Card>
      <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
        <Image
          src={carport.image}
          alt={carport.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {carport.features && carport.features.length > 0 && (
          <div className="absolute right-3 top-3 flex gap-1">
            {carport.features.map((feature) => (
              <Chip key={feature}>{feature}</Chip>
            ))}
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="mb-1 text-base font-semibold">{carport.title}</div>
        <div className="mb-2 text-sm text-text-secondary">
          {formatPrice(carport.price)}
        </div>
        <div className="mb-4 text-xs text-text-muted">
          Lead time {LEAD_TIME} · Install {INSTALL_TIME}
        </div>
        <div className="flex gap-2">
          <Link
            href={`/carports/${carport.slug}`}
            className="flex-1 rounded-lg border border-border bg-white px-3 py-2 text-center text-sm font-semibold text-text-primary hover:shadow-sm"
          >
            View details
          </Link>
          <Link
            href={`/order?model=${carport.slug}`}
            className="flex-1 rounded-lg bg-accent-primary px-3 py-2 text-center text-sm font-semibold text-white hover:shadow"
          >
            Order
          </Link>
        </div>
      </div>
    </Card>
  );
}


