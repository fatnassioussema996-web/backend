'use client';

import { Children, isValidElement, ReactNode } from 'react';
import { FadeUp } from './FadeUp';
import { STAGGER_DELAY } from '@/lib/constants';

interface StaggerProps {
  children: ReactNode;
  baseDelay?: number;
}

export function Stagger({ children, baseDelay = STAGGER_DELAY.normal }: StaggerProps) {
  const kids = Children.toArray(children);

  return (
    <>
      {kids.map((child, i) => {
        let className = '';
        if (isValidElement(child) && child.props) {
          const props = child.props as { className?: string };
          if (typeof props.className === 'string') {
            className = props.className;
          }
        }

        return (
          <FadeUp key={i} delay={i * baseDelay} className={className}>
            {child}
          </FadeUp>
        );
      })}
    </>
  );
}

