'use client';

import React from 'react';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import { Check, ChevronRight, Sparkles } from 'lucide-react';
import { pricingPlans, type PricingPlan } from '@/content/pricing';
import { SectionHeading } from './SectionHeading';

/** Pictogramme noir sur blanc de style « bonhomme » qui évolue selon le forfait */
function TierPersonIcon({ level }: { level: 1 | 2 | 3 }) {
  return (
    <div
      className="inline-flex h-12 px-3 items-center justify-center rounded-2xl bg-white border border-black/10 text-[#0B0B0F] shadow-2xs"
      aria-hidden="true"
    >
      {level === 1 ? (
        <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="8.5" r="4.5" fill="#0B0B0F" />
          <path d="M5.5 23.5c1-4.8 4.2-7.5 8.5-7.5s7.5 2.7 8.5 7.5" fill="#0B0B0F" />
        </svg>
      ) : level === 2 ? (
        <svg width="42" height="26" viewBox="0 0 44 28" fill="none">
          <circle cx="15" cy="9" r="4" fill="#0B0B0F" />
          <path d="M7.5 23.5c.9-4.3 3.6-6.7 7.5-6.7s6.6 2.4 7.5 6.7" fill="#0B0B0F" />
          <circle cx="29" cy="8.5" r="4" fill="#0B0B0F" fillOpacity="0.72" />
          <path
            d="M22.5 23.5c.8-4 3.2-6.2 6.5-6.2s5.7 2.2 6.5 6.2"
            fill="#0B0B0F"
            fillOpacity="0.72"
          />
        </svg>
      ) : (
        <svg width="54" height="26" viewBox="0 0 56 28" fill="none">
          <circle cx="14" cy="9.5" r="3.6" fill="#0B0B0F" fillOpacity="0.68" />
          <path
            d="M7.5 23.5c.8-3.8 3.2-5.9 6.5-5.9s5.7 2.1 6.5 5.9"
            fill="#0B0B0F"
            fillOpacity="0.68"
          />
          <circle cx="42" cy="9.5" r="3.6" fill="#0B0B0F" fillOpacity="0.68" />
          <path
            d="M35.5 23.5c.8-3.8 3.2-5.9 6.5-5.9s5.7 2.1 6.5 5.9"
            fill="#0B0B0F"
            fillOpacity="0.68"
          />
          <circle cx="28" cy="8" r="4.3" fill="#0B0B0F" />
          <path d="M19.8 23.5c1-4.6 3.9-7.1 8.2-7.1s7.2 2.5 8.2 7.1" fill="#0B0B0F" />
        </svg>
      )}
    </div>
  );
}

function PricingCard({ plan }: { plan: PricingPlan }) {
  return (
    <article
      className={`rounded-[24px] bg-white p-7 sm:p-8 flex flex-col justify-between h-full transition-shadow ${
        plan.popular
          ? 'border-2 border-[#FF5A36] shadow-xl shadow-[#FF5A36]/10'
          : 'border border-black/12 shadow-xs'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <TierPersonIcon level={plan.tierLevel} />
          {plan.popular && plan.popularBadge ? (
            <span className="inline-flex items-center rounded-full bg-[#FF5A36]/12 text-[#FF5A36] px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
              {plan.popularBadge}
            </span>
          ) : null}
        </div>

        <h3 className="mt-5 text-2xl font-extrabold text-[#0B0B0F] tracking-tight">
          {plan.name}
        </h3>

        {/* Prix en très grand suivi de / mois en petit gris */}
        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-5xl font-extrabold tracking-tight text-[#0B0B0F] tabular-nums">
            {plan.price}&nbsp;{plan.currency}
          </span>
          <span className="text-sm font-medium text-[#6B7280]">{plan.periodLabel}</span>
        </div>

        {/* Bouton noir en pilule avec chevron */}
        <Link
          href={`/contact?forfait=${plan.id}`}
          className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0B0B0F] hover:bg-[#23232D] text-white font-semibold py-3.5 px-6 text-sm sm:text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A36]"
        >
          <span>{plan.ctaLabel}</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        {/* Ligne "Tout dans X et :" */}
        <div className="mt-7 pb-4 border-b border-black/10 flex items-center gap-2.5 text-sm font-semibold text-[#0B0B0F]">
          <Sparkles className="h-4 w-4 text-[#0B0B0F] shrink-0" aria-hidden="true" />
          <span>{plan.includesHeader}</span>
        </div>

        {/* Liste à coches */}
        <ul className="mt-5 space-y-3.5">
          {plan.features.map((feat) => (
            <li key={feat} className="flex items-start gap-3 text-sm text-[#1F2937] leading-snug">
              <Check className="h-4 w-4 text-[#0B0B0F] mt-0.5 shrink-0" aria-hidden="true" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Petite mention en bas */}
      <p className="mt-8 pt-4 text-xs text-[#6B7280]">{plan.footnote}</p>
    </article>
  );
}

interface PricingCarouselProps {
  showHeading?: boolean;
}

export function PricingCarousel({ showHeading = true }: PricingCarouselProps) {
  const [emblaRef] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
  });

  return (
    <section aria-label="Tarification" className="py-20 sm:py-28 bg-[#FAFAFB]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {showHeading ? (
          <SectionHeading
            eyebrow="TARIFICATION"
            title="Des forfaits simples, sans surprise"
            subtitle="Installation gratuite et essai gratuit d'un mois inclus dans chaque forfait."
          />
        ) : null}

        {/* Mobile : carrousel horizontal Embla */}
        <div className={`${showHeading ? 'mt-10' : ''} md:hidden`}>
          <div
            ref={emblaRef}
            className="overflow-hidden -mx-5 px-5 cursor-grab active:cursor-grabbing"
            role="region"
            aria-roledescription="carrousel"
            aria-label="Forfaits MyCall"
          >
            <div className="flex gap-4">
              {pricingPlans.map((plan) => (
                <div key={plan.id} className="flex-[0_0_86%] min-w-0">
                  <PricingCard plan={plan} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop : 3 cartes côte à côte */}
        <div
          className={`${showHeading ? 'mt-12' : ''} hidden md:grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch`}
        >
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
}
