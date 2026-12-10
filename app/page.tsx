import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';
import { siteConfig } from '@/content/site';
import { trustData } from '@/content/trust';
import { LogoMarquee } from '@/components/LogoMarquee';
import { GradientHairline } from '@/components/GradientHairline';
import { StatsSection } from '@/components/StatsSection';
import { ServicesCarousel } from '@/components/ServicesCarousel';
import { NotificationPhone } from '@/components/NotificationPhone';
import { ReviewsCarousel } from '@/components/ReviewsCarousel';
import { AuthorityTestimonials } from '@/components/AuthorityTestimonials';
import { PricingCarousel } from '@/components/PricingCarousel';
import { FAQ } from '@/components/FAQ';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'MyCall | Agents vocaux IA 24/7 pour PME de services au Canada',
  description: siteConfig.description,
  openGraph: {
    title: `MyCall | ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
};

export default function HomePage() {
  return (
    <>
      {/* 7.1 Bannière (hero) — réf. 193711 */}
      <section
        aria-label="Présentation principale"
        className="relative min-h-[84vh] sm:min-h-[88vh] flex items-center justify-center px-5 sm:px-8 pt-20 pb-14 overflow-hidden bg-[#0B0B0F] text-white"
      >
        <Image
          src={siteConfig.hero.imageSrc}
          alt={siteConfig.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        {/* Dégradé d'assombrissement pour garantir la lisibilité */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0B0B0F]/75 via-[#0B0B0F]/65 to-[#0B0B0F]/90"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-4xl text-center flex flex-col items-center">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[1.12] text-white">
            {siteConfig.hero.headline}
          </h1>

          {/* Juste en dessous du slogan : ligne de confiance (trust) */}
          <div className="mt-5 flex flex-col items-center gap-1.5">
            <div className="inline-flex flex-wrap items-center justify-center gap-2.5 text-sm sm:text-base">
              <span className="font-bold text-white">{trustData.statusLabel}</span>
              <span
                className="inline-flex items-center gap-1"
                aria-label={`Note de ${trustData.rating} sur ${trustData.maxRating}`}
              >
                {Array.from({ length: trustData.starsCount }).map((_, idx) => (
                  <span
                    key={idx}
                    className="inline-flex h-5 w-5 items-center justify-center rounded-[4px] bg-[#00B67A] text-white"
                  >
                    <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  </span>
                ))}
              </span>
              <span className="font-semibold text-white">
                {trustData.rating} sur {trustData.maxRating}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-white/75">{trustData.mention}</p>
          </div>

          <p className="mt-5 max-w-2xl text-sm sm:text-lg text-gray-200 leading-relaxed">
            {siteConfig.hero.subtitle}
          </p>

          {/* Bouton CTA principal vers /tarification */}
          <div className="mt-8 flex flex-col items-center gap-4">
            <Link
              href={siteConfig.hero.ctaHref}
              className="group inline-flex items-center gap-4 rounded-full bg-white/95 hover:bg-white p-1.5 pl-7 sm:pl-8 pr-1.5 text-[#0B0B0F] shadow-[0_18px_45px_-12px_rgba(0,0,0,0.75),0_0_0_1px_rgba(255,255,255,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_55px_-12px_rgba(255,90,54,0.45),0_0_0_1px_rgba(255,255,255,0.85)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A36]"
            >
              <span className="py-2 sm:py-2.5 text-sm sm:text-base font-bold tracking-tight text-[#0B0B0F]">
                {siteConfig.hero.ctaLabel}
              </span>
              <span className="inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-[#FF5A36] text-white shadow-sm transition-all duration-300 group-hover:bg-[#0B0B0F] group-hover:scale-105">
                <ArrowRight
                  className="h-4 w-4 sm:h-5 sm:w-5 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>

            <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm text-white/75">
              <span>Installation gratuite</span>
              <span aria-hidden="true" className="text-[#FF5A36]">
                •
              </span>
              <span>Sans engagement caché</span>
              <span aria-hidden="true" className="text-[#FF5A36]">
                •
              </span>
              <span>Disponible 24/7</span>
            </p>
          </div>
        </div>
      </section>

      {/* 7.2 Bandeau de logos défilants */}
      <LogoMarquee />

      {/* 7.3 Ligne fine dégradée */}
      <GradientHairline className="py-2" />

      {/* 7.4 Texte de présentation + bouton vers /tarification */}
      <section aria-label="Présentation de MyCall" className="py-16 sm:py-24 px-5 sm:px-8 bg-white">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xl sm:text-2xl lg:text-3xl font-semibold text-[#0B0B0F] leading-snug tracking-tight">
            {siteConfig.presentation.text}
          </p>
          <div className="mt-9">
            <Link
              href={siteConfig.presentation.ctaHref}
              className="group inline-flex items-center gap-3 rounded-full bg-[#0B0B0F] hover:bg-[#23232D] text-white font-semibold px-7 py-4 text-sm sm:text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A36]"
            >
              <span>{siteConfig.presentation.ctaLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* 7.5 Statistiques (colonne de 4 statistiques) */}
      <StatsSection />

      {/* 7.6 Bloc de positionnement (statement typographique pleine largeur) */}
      <section
        aria-label="Positionnement MyCall"
        className="py-16 sm:py-24 px-5 sm:px-8 bg-[#0B0B0F] text-white"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#FF5A36]">
            {siteConfig.positioning.brand}
          </p>
          <h2 className="mt-4 text-4xl sm:text-6xl lg:text-8xl font-extrabold tracking-tight leading-[0.98] text-white">
            {siteConfig.positioning.statement}
          </h2>
          <p className="mt-6 text-base sm:text-xl text-[#9CA3AF] max-w-2xl">
            {siteConfig.positioning.subtext}
          </p>
        </div>
      </section>

      {/* 7.7 Carrousel des services — réf. 193306 */}
      <ServicesCarousel />

      {/* 7.8 Téléphone à notifications — réf. 190606 */}
      <NotificationPhone />

      {/* 7.9 Avis clients (carrousel épuré) */}
      <ReviewsCarousel />

      {/* 7.10 Témoignages d'autorités */}
      <AuthorityTestimonials />

      {/* 7.11 Carrousel de tarification — réf. 202521 */}
      <PricingCarousel />

      {/* 7.12 FAQ — réf. 191824 */}
      <FAQ contactHref="#contact" />

      {/* 7.13 Formulaire de contact — réf. 191943 */}
      <ContactForm />
    </>
  );
}
