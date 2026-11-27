'use client';

import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { Star } from 'lucide-react';
import { clientReviews } from '@/content/reviews';
import { SectionHeading } from './SectionHeading';

export function ReviewsCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    loop: false,
    containScroll: 'trimSnaps',
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const syncCarousel = () => {
      setScrollSnaps(emblaApi.scrollSnapList());
      onSelect();
    };
    const rafId = requestAnimationFrame(syncCarousel);
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', syncCarousel);
    return () => {
      cancelAnimationFrame(rafId);
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', syncCarousel);
    };
  }, [emblaApi, onSelect]);

  return (
    <section aria-label="Avis clients" className="py-20 sm:py-28 px-5 sm:px-8 bg-[#FAFAFB]">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="AVIS CLIENTS"
          title="Des PME québécoises qui ne manquent plus un appel"
          subtitle="Exemples de retours d’expérience — à remplacer par vos avis clients vérifiés."
        />

        <div
          ref={emblaRef}
          className="mt-10 sm:mt-12 overflow-hidden cursor-grab active:cursor-grabbing"
          role="region"
          aria-roledescription="carrousel"
          aria-label="Avis de nos clients"
        >
          <div className="flex gap-5 sm:gap-6">
            {clientReviews.map((review) => (
              <article
                key={review.id}
                className="flex-[0_0_88%] sm:flex-[0_0_48%] lg:flex-[0_0_32%] rounded-[24px] bg-white border border-black/10 p-7 sm:p-8 flex flex-col justify-between shadow-xs"
              >
                <div>
                  {/* Étoiles en haut */}
                  <div
                    className="flex items-center gap-1 text-[#FF5A36]"
                    aria-label={`${review.stars} étoiles sur 5`}
                  >
                    {Array.from({ length: review.stars }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>

                  {/* Témoignage au centre */}
                  <blockquote className="mt-5 text-base sm:text-lg text-[#0B0B0F] leading-relaxed font-medium">
                    « {review.quote} »
                  </blockquote>
                </div>

                {/* Nom puis fonction en bas */}
                <div className="mt-7 pt-5 border-t border-black/8">
                  <p className="font-bold text-sm sm:text-base text-[#0B0B0F]">{review.author}</p>
                  <p className="text-xs sm:text-sm text-[#6B7280] mt-0.5">{review.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Points de pagination */}
        {scrollSnaps.length > 1 ? (
          <div className="mt-8 flex items-center justify-center gap-2.5">
            {scrollSnaps.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => emblaApi?.scrollTo(idx)}
                aria-label={`Aller au groupe d'avis ${idx + 1}`}
                aria-current={idx === selectedIndex ? 'true' : undefined}
                className={`h-2.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A36] ${
                  idx === selectedIndex
                    ? 'w-7 bg-[#0B0B0F]'
                    : 'w-2.5 bg-black/20 hover:bg-black/40'
                }`}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
