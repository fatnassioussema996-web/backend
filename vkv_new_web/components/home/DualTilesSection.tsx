'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

interface TileFullProps {
  href: string;
  title: string;
  subtitle?: string;
  img: string;
}

function TileFull({ href, title, subtitle, img }: TileFullProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative block bg-white min-h-[60vh] md:min-h-screen overflow-hidden group">
      <Link 
        href={href} 
        aria-label={`${title} tile`} 
        className="relative block h-full w-full"
      >
        {/* Image with zoom effect */}
        <motion.div
          className="absolute inset-0"
          whileHover={prefersReduced ? {} : { scale: 1.05 }}
          transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <Image
            src={img}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </motion.div>

        {/* Overlay with hover effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent"
          whileHover={prefersReduced ? {} : { opacity: 0.85 }}
          transition={{ duration: 0.3 }}
        />

        {/* Content with lift effect */}
        <motion.div
          className="absolute bottom-10 left-10 right-10"
          whileHover={prefersReduced ? {} : { y: -8 }}
          transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <h2 className="text-4xl font-semibold text-white md:text-5xl">{title}</h2>
          {subtitle && <p className="mt-2 max-w-xl text-white/85">{subtitle}</p>}
          <motion.span
            className="mt-4 inline-flex items-center rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-text-primary backdrop-blur"
            whileHover={prefersReduced ? {} : { scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            Explore →
          </motion.span>
        </motion.div>
      </Link>
    </div>
  );
}

export function DualTilesSection() {
  return (
    <section className="relative border-b border-border">
      <div className="grid min-h-screen grid-cols-1 gap-px bg-border md:grid-cols-2">
        <TileFull
          href="/carports"
          title="Carports"
          subtitle="PV‑ready, EV‑ready, Nordic loads"
          img="/plate_1.webp"
        />
        <TileFull
          href="/carports/bin-shelters"
          title="Bin Shelters"
          subtitle="Cladding options, security & ventilation"
          img="/plate_2.webp"
        />
      </div>
    </section>
  );
}

