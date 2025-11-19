import { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  bg?: 'bg-white' | 'bg-background-main' | 'bg-background-light';
  id?: string;
}

export function Section({ 
  children, 
  className = '', 
  bg = 'bg-white',
  id 
}: SectionProps) {
  const bgClass = bg === 'bg-background-main' 
    ? 'bg-background-main' 
    : bg === 'bg-background-light'
    ? 'bg-background-light'
    : 'bg-white';

  return (
    <section 
      id={id} 
      className={`${bgClass} border-b border-border ${className}`}
    >
      {children}
    </section>
  );
}


