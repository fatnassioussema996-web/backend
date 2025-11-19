import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div 
      className={`rounded-2xl border border-border bg-white shadow-[0_10px_30px_rgba(25,35,45,0.06)] ${className}`}
    >
      {children}
    </div>
  );
}


