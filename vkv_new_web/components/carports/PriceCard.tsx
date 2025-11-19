import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { formatPrice } from '@/lib/format';
import { LEAD_TIME, INSTALL_TIME } from '@/lib/constants';

interface PriceCardProps {
  price: number;
}

export function PriceCard({ price }: PriceCardProps) {
  return (
    <Card>
      <div className="grid grid-cols-12 gap-6 p-5">
        <div className="col-span-12 lg:col-span-7">
          <div className="text-2xl font-semibold">{formatPrice(price)}</div>
          <div className="text-sm text-text-secondary">
            Lead time {LEAD_TIME} · Install {INSTALL_TIME}
          </div>
          <ul className="mt-3 list-disc pl-5 text-sm text-text-primary">
            <li>Includes: structure, roof (Metal/Poly), fixings, drawings</li>
            <li>Optional: PV set, EV charger, color RAL</li>
          </ul>
        </div>
        <div className="col-span-12 lg:col-span-5 flex items-start gap-2 lg:justify-end">
          <Button href="/order" variant="primary">
            Order this model
          </Button>
          <Button href="#docs" variant="secondary">
            View documentation
          </Button>
        </div>
      </div>
    </Card>
  );
}


