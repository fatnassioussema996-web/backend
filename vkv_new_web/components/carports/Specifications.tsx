import { Card } from '@/components/ui/Card';
import { CarportSpecifications } from '@/types/carport';

interface SpecificationsProps {
  specifications: CarportSpecifications;
}

export function Specifications({ specifications }: SpecificationsProps) {
  const specs = [
    { label: 'Width', value: specifications.width },
    { label: 'Depth', value: specifications.depth },
    { label: 'Snow load', value: specifications.snowLoad },
    { label: 'Wind load', value: specifications.windLoad },
    { label: 'Roof', value: specifications.roof },
    { label: 'Warranty', value: specifications.warranty },
  ];

  return (
    <Card>
      <div className="p-5">
        <div className="mb-3 text-lg font-semibold">Key specifications</div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-text-primary">
          {specs.map((spec) => (
            <div key={spec.label}>
              <span className="text-text-secondary">{spec.label}</span>
              <br />
              {spec.value}
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}


