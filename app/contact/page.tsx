import React from 'react';
import type { Metadata } from 'next';
import { contactContent } from '@/content/contact';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    "Contactez MyCall pour activer votre installation gratuite et votre essai gratuit d'un mois d'agent vocal IA au Québec.",
  openGraph: {
    title: 'Contact | MyCall',
    description: "Parlons de l'automatisation de vos appels dès aujourd'hui.",
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ forfait?: string }>;
}) {
  const params = await searchParams;
  const defaultPlan = params.forfait ? params.forfait.toUpperCase() : undefined;

  return (
    <div className="pt-16 sm:pt-20 bg-[#0B0B0F] text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 pb-2">
        <p className="max-w-2xl text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
          {contactContent.pageIntro}
        </p>
      </div>

      <ContactForm defaultPlan={defaultPlan} titleAs="h1" />
    </div>
  );
}
