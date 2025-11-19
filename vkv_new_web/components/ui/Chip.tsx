import { ReactNode } from 'react';

interface ChipProps {
  children: ReactNode;
  className?: string;
}

export function Chip({ children, className = '' }: ChipProps) {
  return (
    <span 
      className={`inline-flex items-center rounded-full border border-border bg-white/80 px-2.5 py-1 text-xs text-text-secondary shadow-sm backdrop-blur ${className}`}
    >
      {children}
    </span>
  );
}


