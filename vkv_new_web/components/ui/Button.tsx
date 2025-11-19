import Link from 'next/link';
import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-semibold transition-all';
  
  const variantStyles = {
    primary: 'bg-accent-primary text-white shadow-sm hover:shadow',
    secondary: 'bg-white text-text-primary border border-border hover:shadow-sm',
    outline: 'border border-border bg-white text-text-primary hover:shadow-sm',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs rounded-full',
    md: 'px-5 py-3 text-sm rounded-xl',
    lg: 'px-6 py-4 text-base rounded-xl',
  };

  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClassName}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={combinedClassName}
    >
      {children}
    </button>
  );
}


