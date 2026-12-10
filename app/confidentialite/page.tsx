import React from 'react';
import type { Metadata } from 'next';
import { siteConfig } from '@/content/site';
import { SectionHeading } from '@/components/SectionHeading';

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description:
    'Politique de confidentialité et protection des renseignements personnels (LPRPDE / Loi 25) de MyCall.',
};

export default function ConfidentialitePage() {
  return (
    <div className="pt-28 sm:pt-36 pb-20 px-5 sm:px-8 bg-white">
      <div className="mx-auto max-w-3xl space-y-8">
        <SectionHeading
          eyebrow="CONFIDENTIALITÉ & LPRPDE"
          title="Politique de confidentialité"
          subtitle="// TODO: faire réviser et compléter par un conseiller juridique selon vos traitements réels."
          titleAs="h1"
        />

        <div className="space-y-6 text-sm sm:text-base text-[#4B5563] leading-relaxed">
          <div>
            <h2 className="text-lg font-bold text-[#0B0B0F]">
              Collecte des renseignements via le formulaire
            </h2>
            <p className="mt-2">
              Les informations transmises via le formulaire de contact (nom, adresse e-mail, numéro
              de téléphone, entreprise et message) servent uniquement à répondre à votre demande et
              à organiser la mise en place de votre essai gratuit.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#0B0B0F]">Conservation et sécurité</h2>
            <p className="mt-2">
              Nous appliquons des mesures techniques et organisationnelles raisonnables pour
              protéger vos renseignements personnels contre tout accès non autorisé.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#0B0B0F]">Responsable des renseignements</h2>
            <p className="mt-2">
              Pour toute demande d&apos;accès, de rectification ou de suppression, écrivez à{' '}
              <a href={`mailto:${siteConfig.email}`} className="text-[#FF5A36] underline">
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
