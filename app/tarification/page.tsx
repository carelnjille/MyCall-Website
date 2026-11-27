import React from 'react';
import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import { pricingIntro } from '@/content/pricing';
import { SectionHeading } from '@/components/SectionHeading';
import { PricingCarousel } from '@/components/PricingCarousel';
import { FAQ } from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Tarification',
  description:
    "Découvrez les forfaits mensuels de MyCall : installation gratuite, essai gratuit d'un mois et aucun engagement caché.",
  openGraph: {
    title: 'Tarification | MyCall',
    description: "Installation gratuite et essai gratuit d'un mois sur tous nos forfaits.",
  },
};

export default function TarificationPage() {
  return (
    <div className="pt-24 sm:pt-32 bg-white">
      {/* Court texte d'introduction en haut */}
      <section className="px-5 sm:px-8 pb-12 sm:pb-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow={pricingIntro.eyebrow}
            title={pricingIntro.title}
            subtitle={pricingIntro.subtitle}
            titleAs="h1"
          />

          <ul className="mt-8 flex flex-wrap gap-3 sm:gap-4">
            {pricingIntro.highlights.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2 rounded-full bg-[#FAFAFB] border border-black/10 px-4 py-2 text-sm font-semibold text-[#0B0B0F]"
              >
                <Check className="h-4 w-4 text-[#FF5A36]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Carrousel de tarification réutilisé */}
      <PricingCarousel showHeading={false} />

      {/* FAQ réutilisée */}
      <FAQ contactHref="/contact" />
    </div>
  );
}
