'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { homeServicesCarousel } from '@/content/services';
import { SectionHeading } from './SectionHeading';

export function ServicesCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: false,
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const rafId = requestAnimationFrame(onSelect);
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      cancelAnimationFrame(rafId);
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section aria-label="Nos services" className="py-20 sm:py-28 overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="VOTRE QUOTIDIEN"
            title="Automatiser vos appels peut tout changer"
            subtitle="Des agents vocaux IA qui décrochent instantanément, répondent avec précision et transforment chaque sonnerie en action concrète."
          />

          {/* Flèches sur desktop */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              disabled={!canScrollPrev}
              aria-label="Service précédent"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/15 text-[#0B0B0F] hover:bg-[#0B0B0F] hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A36]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              disabled={!canScrollNext}
              aria-label="Service suivant"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/15 text-[#0B0B0F] hover:bg-[#0B0B0F] hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A36]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Carrousel Embla : la carte suivante dépasse toujours à droite */}
      <div className="mt-10 sm:mt-12 pl-5 sm:pl-8 max-w-[1440px] mx-auto">
        <div
          ref={emblaRef}
          className="overflow-hidden cursor-grab active:cursor-grabbing"
          role="region"
          aria-roledescription="carrousel"
          aria-label="Carrousel des services MyCall"
        >
          <div className="flex gap-4 sm:gap-6 pr-5 sm:pr-8">
            {homeServicesCarousel.map((service) => (
              <article
                key={service.id}
                className="relative flex-[0_0_78%] sm:flex-[0_0_46%] lg:flex-[0_0_31%] h-[420px] sm:h-[460px] rounded-[24px] overflow-hidden bg-[#0B0B0F] select-none shadow-sm"
              >
                <Image
                  src={service.imageSrc}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 31vw"
                  className="object-cover"
                />

                {/* Dégradé de lisibilité */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/15"
                  aria-hidden="true"
                />

                <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-6">
                  {/* Pastille translucide en haut */}
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/88 backdrop-blur-md px-4 py-2 text-sm font-semibold text-[#0B0B0F] shadow-sm">
                      <span aria-hidden="true">{service.emoji}</span>
                      <span>{service.badgeLabel}</span>
                    </span>
                  </div>

                  {/* Promesse en titre + explication concrète en plus petit */}
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug tracking-tight">
                      {service.promiseTitle}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-white/85 leading-relaxed">
                      {service.featureDescription}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
