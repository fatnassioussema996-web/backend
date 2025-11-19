'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ReactNode } from 'react';
import { ANIMATION_DURATION, ANIMATION_EASING } from '@/lib/constants';

interface FadeUpProps {
  children: ReactNode;
  delay?: number;
  asDiv?: boolean;
  className?: string;
}

export function FadeUp({ 
  children, 
  delay = 0, 
  asDiv = false, 
  className = '' 
}: FadeUpProps) {
  const prefersReduced = useReducedMotion();
  
  const variants = prefersReduced
    ? {
        hidden: { opacity: 0 },
        show: { 
          opacity: 1, 
          transition: { 
            duration: 0.2, 
            delay 
          } 
        },
      }
    : {
        hidden: { opacity: 0, y: 16 },
        show: { 
          opacity: 1, 
          y: 0, 
          transition: { 
            duration: ANIMATION_DURATION.normal, 
            delay, 
            ease: ANIMATION_EASING 
          } 
        },
      };

  const Comp = asDiv ? motion.div : motion.article;

  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={variants}
    >
      {children}
    </Comp>
  );
}


