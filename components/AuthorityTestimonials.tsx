import React from 'react';
import Image from 'next/image';
import { authorityTestimonials } from '@/content/reviews';
import { SectionHeading } from './SectionHeading';

export function AuthorityTestimonials() {
  return (
    <section
      aria-label="Témoignages d'autorités"
      className="py-20 sm:py-28 px-5 sm:px-8 bg-white"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="VOIX DE RÉFÉRENCE"
          title="Recommandé par des spécialistes de l’expérience client"
          subtitle="Des témoignages d’autorités sectorielles empilés avec photo, commentaire et carte d’identité."
        />

        {/* Série de témoignages empilés verticalement */}
        <div className="mt-12 space-y-10">
          {authorityTestimonials.map((item) => (
            <article key={item.id} className="flex flex-col sm:flex-row items-start gap-5 sm:gap-7">
              {/* Photo */}
              <div className="relative h-20 w-20 sm:h-24 sm:w-24 rounded-full overflow-hidden border border-black/10 shrink-0 bg-[#F3F4F6]">
                <Image
                  src={item.photoSrc}
                  alt={item.photoAlt}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>

              {/* Carte du commentaire + carte plus fine dessous (nom et fonction uniquement) */}
              <div className="flex-1 w-full">
                <div className="rounded-[24px] bg-[#FAFAFB] border border-black/10 p-6 sm:p-8 shadow-xs">
                  <blockquote className="text-base sm:text-lg text-[#0B0B0F] leading-relaxed font-medium">
                    {item.quote}
                  </blockquote>
                </div>

                <div className="mt-2.5 mx-2 sm:mx-4 rounded-[16px] bg-white border border-black/10 px-5 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 shadow-2xs">
                  <p className="text-sm font-bold text-[#0B0B0F]">{item.author}</p>
                  <p className="text-xs sm:text-sm text-[#6B7280]">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
