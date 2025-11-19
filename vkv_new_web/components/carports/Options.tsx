import { Card } from '@/components/ui/Card';
import { CarportOption } from '@/types/carport';

interface OptionsProps {
  options: CarportOption[];
}

export function Options({ options }: OptionsProps) {
  return (
    <Card>
      <div className="p-5">
        <div className="mb-3 text-lg font-semibold">Options</div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          {options.map((option, index) => (
            <div
              key={index}
              className="type-option rounded-lg border border-border bg-white p-3"
            >
              <div className="font-medium">{option.title}</div>
              <div className="text-text-secondary">{option.description}</div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}


