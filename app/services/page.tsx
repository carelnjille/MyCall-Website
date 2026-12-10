import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Calendar,
  Clock,
  Globe,
  Mail,
  MessageSquare,
  Phone,
  Repeat,
  Scale,
  Shield,
  Sparkles,
  Stethoscope,
  Target,
  Wrench,
} from 'lucide-react';
import { servicesPageSections, type ServiceGridItem } from '@/content/services';
import { SectionHeading } from '@/components/SectionHeading';
import { GradientHairline } from '@/components/GradientHairline';

export const metadata: Metadata = {
  title: 'Services',
  description:
    "Découvrez nos agents vocaux IA pour PME au Canada : prise d'appels 24/7, prise de rendez-vous, qualification de leads et envoi d'e-mails Gmail.",
  openGraph: {
    title: 'Services | MyCall',
    description:
      "Automatisation complète des appels pour cliniques, artisans, cabinets et gestionnaires immobiliers partout au Canada.",
  },
};

function ServiceIcon({ name }: { name: ServiceGridItem['iconName'] }) {
  const props = { className: 'h-4 w-4 text-[#0B0B0F]', 'aria-hidden': true as const };
  switch (name) {
    case 'phone':
      return <Phone {...props} />;
    case 'calendar':
      return <Calendar {...props} />;
    case 'message-square':
      return <MessageSquare {...props} />;
    case 'mail':
      return <Mail {...props} />;
    case 'target':
      return <Target {...props} />;
    case 'shield':
      return <Shield {...props} />;
    case 'clock':
      return <Clock {...props} />;
    case 'globe':
      return <Globe {...props} />;
    case 'repeat':
      return <Repeat {...props} />;
    case 'wrench':
      return <Wrench {...props} />;
    case 'stethoscope':
      return <Stethoscope {...props} />;
    case 'scale':
      return <Scale {...props} />;
    case 'building':
      return <Building2 {...props} />;
    case 'sparkles':
    default:
      return <Sparkles {...props} />;
  }
}

export default function ServicesPage() {
  return (
    <div className="pt-24 sm:pt-32 bg-white">
      {/* En-tête de la page */}
      <section className="px-5 sm:px-8 pb-14 sm:pb-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="NOS SERVICES"
            title="Tout ce que votre agent vocal IA gère pour vous"
            subtitle="Une architecture vocale pensée pour les petites entreprises de services au Canada : accueil immédiat, intégration à votre agenda et suivis Gmail automatisés."
            titleAs="h1"
          />
        </div>
      </section>

      <GradientHairline />

      {/* Trois sections, chacune avec le titre en haut et un petit texte gris dessous */}
      {servicesPageSections.map((section, sectionIdx) => (
        <section
          key={section.id}
          aria-labelledby={`section-${section.id}`}
          className={`py-16 sm:py-24 px-5 sm:px-8 ${
            sectionIdx % 2 === 1 ? 'bg-[#FAFAFB]' : 'bg-white'
          }`}
        >
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0F]">
                <span aria-hidden="true" className="text-[#FF5A36] font-bold">
                  ⌝
                </span>
                <span>{section.eyebrow}</span>
              </p>
              <h2
                id={`section-${section.id}`}
                className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0B0F]"
              >
                {section.title}
              </h2>
              <p className="mt-3 text-base text-[#6B7280] leading-relaxed">{section.subtitle}</p>
            </div>

            {/* Grille de cartes réutilisant le style du carrousel de services */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.items.map((item) => (
                <article
                  key={item.id}
                  className="relative rounded-[24px] overflow-hidden bg-gradient-to-br from-[#14151C] via-[#1C1E28] to-[#2B1917] text-white p-6 sm:p-7 flex flex-col justify-between min-h-[260px] shadow-sm border border-black/10"
                >
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-md px-3.5 py-2 text-xs font-semibold text-[#0B0B0F]">
                      <ServiceIcon name={item.iconName} />
                      <span aria-hidden="true">{item.emoji}</span>
                    </span>
                  </div>

                  <div className="mt-8">
                    <h3 className="text-xl font-extrabold tracking-tight text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-white/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Appel à l'action final vers /tarification */}
      <section className="py-20 sm:py-24 px-5 sm:px-8 bg-[#0B0B0F] text-white text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Prêt à tester MyCall gratuitement pendant 1 mois ?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#9CA3AF]">
            Installation gratuite, mise en ligne rapide et sans engagement caché.
          </p>
          <div className="mt-8">
            <Link
              href="/tarification"
              className="group inline-flex items-center gap-3 rounded-full bg-white hover:bg-gray-100 text-[#0B0B0F] font-bold px-8 py-4 text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A36]"
            >
              <span>Voir la tarification</span>
              <ArrowRight
                className="h-5 w-5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
