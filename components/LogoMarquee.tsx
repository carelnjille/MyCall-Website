import React from 'react';
import Image from 'next/image';
import { partnerLogos } from '@/content/logos';

export function LogoMarquee() {
  const duplicatedLogos = [...partnerLogos, ...partnerLogos];

  return (
    <section
      aria-label="Médias, technologies IA et entreprises partenaires"
      className="py-8 sm:py-10 bg-white overflow-hidden"
    >
      <div className="marquee-wrapper relative">
        {/* Dégradés latéraux */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-white to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-white to-transparent"
          aria-hidden="true"
        />

        <div className="animate-marquee items-center gap-12 sm:gap-16 px-6">
          {duplicatedLogos.map((logo, idx) => (
            <div
              key={`${logo.id}-${idx}`}
              className="shrink-0 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300"
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={170}
                height={38}
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
