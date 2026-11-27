import React from 'react';
import type { Metadata } from 'next';
import { siteConfig } from '@/content/site';
import { SectionHeading } from '@/components/SectionHeading';

export const metadata: Metadata = {
  title: 'Mentions légales',
  description: 'Mentions légales du site web de MyCall.',
};

export default function MentionsLegalesPage() {
  return (
    <div className="pt-28 sm:pt-36 pb-20 px-5 sm:px-8 bg-white">
      <div className="mx-auto max-w-3xl space-y-8">
        <SectionHeading
          eyebrow="INFORMATIONS LÉGALES"
          title="Mentions légales"
          subtitle="// TODO: compléter avec les informations juridiques officielles de votre société au Québec."
          titleAs="h1"
        />

        <div className="space-y-6 text-sm sm:text-base text-[#4B5563] leading-relaxed">
          <div>
            <h2 className="text-lg font-bold text-[#0B0B0F]">Éditeur du site</h2>
            <p className="mt-2">
              {siteConfig.legalName} — {siteConfig.city}
              <br />
              Courriel : {siteConfig.email}
              <br />
              Téléphone : {siteConfig.phone}
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#0B0B0F]">Hébergement</h2>
            <p className="mt-2">Site conçu pour un déploiement sur Vercel Inc.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#0B0B0F]">Propriété intellectuelle</h2>
            <p className="mt-2">
              La marque MyCall, les textes et les éléments visuels originaux présentés sur ce site
              sont protégés par les lois applicables en matière de propriété intellectuelle.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
