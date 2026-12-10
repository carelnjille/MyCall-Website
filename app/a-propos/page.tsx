import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { aboutContent } from '@/content/about';
import { teamMembers } from '@/content/team';
import { homeServicesCarousel } from '@/content/services';
import { SectionHeading } from '@/components/SectionHeading';
import { GradientHairline } from '@/components/GradientHairline';

export const metadata: Metadata = {
  title: 'À propos',
  description:
    "Découvrez l'histoire de MyCall, notre approche des agents vocaux IA au Canada et l'équipe derrière le service.",
  openGraph: {
    title: 'À propos | MyCall',
    description:
      "L'agence canadienne basée à Ottawa qui aide les petites entreprises de services à ne plus jamais manquer un appel.",
  },
};

export default function AProposPage() {
  return (
    <div className="pt-24 sm:pt-32 bg-white">
      {/* Intro */}
      <section className="px-5 sm:px-8 pb-16 sm:pb-20">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow={aboutContent.eyebrow}
            title={aboutContent.title}
            subtitle={aboutContent.intro}
            titleAs="h1"
          />
        </div>
      </section>

      <GradientHairline />

      {/* 1. Histoire de l'agence : texte + frise chronologique simple */}
      <section aria-label="Histoire de l'agence" className="py-16 sm:py-24 px-5 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="PARCOURS"
            title={aboutContent.timelineTitle}
            subtitle={aboutContent.timelineSubtitle}
          />

          <ol className="mt-12 relative border-l border-black/15 pl-6 sm:pl-10 space-y-10">
            {aboutContent.timeline.map((milestone) => (
              <li key={milestone.year} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] sm:-left-[47px] top-1.5 h-3.5 w-3.5 rounded-full bg-[#FF5A36] ring-4 ring-white"
                />
                <span className="inline-block rounded-full bg-[#0B0B0F] text-white text-xs font-bold px-3 py-1 tabular-nums">
                  {milestone.year}
                </span>
                <h3 className="mt-3 text-xl sm:text-2xl font-bold text-[#0B0B0F]">
                  {milestone.title}
                </h3>
                <p className="mt-2 text-base text-[#6B7280] leading-relaxed max-w-2xl">
                  {milestone.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 2. Présentation des services (version condensée + lien vers /services) */}
      <section
        aria-label="Présentation des services"
        className="py-16 sm:py-24 px-5 sm:px-8 bg-[#FAFAFB]"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              eyebrow={aboutContent.servicesSummary.eyebrow}
              title={aboutContent.servicesSummary.title}
              subtitle={aboutContent.servicesSummary.subtitle}
            />

            <Link
              href={aboutContent.servicesSummary.ctaHref}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#0B0B0F] hover:bg-[#23232D] text-white font-semibold px-6 py-3.5 text-sm transition-colors shrink-0 w-fit"
            >
              <span>{aboutContent.servicesSummary.ctaLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {homeServicesCarousel.slice(0, 3).map((service) => (
              <article
                key={service.id}
                className="rounded-[24px] bg-white border border-black/10 p-6 sm:p-7 shadow-2xs"
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-[#F3F4F6] px-3.5 py-1.5 text-xs font-semibold text-[#0B0B0F]">
                  <span aria-hidden="true">{service.emoji}</span>
                  <span>{service.badgeLabel}</span>
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#0B0B0F] leading-snug">
                  {service.promiseTitle}
                </h3>
                <p className="mt-2 text-sm text-[#6B7280] leading-relaxed">
                  {service.featureDescription}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Présentation du personnel */}
      <section aria-label="Notre équipe" className="py-16 sm:py-24 px-5 sm:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="L’ÉQUIPE"
            title="Les visages derrière vos agents vocaux"
            subtitle="Profils d'exemple, à remplacer par les membres réels de votre équipe dans /content/team.ts."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {teamMembers.map((member) => (
              <article
                key={member.id}
                className="rounded-[24px] border border-black/10 bg-[#FAFAFB] overflow-hidden flex flex-col"
              >
                <div className="relative h-64 w-full bg-[#F3F4F6]">
                  <Image
                    src={member.photoSrc}
                    alt={`Portrait de ${member.name}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="text-xl font-bold text-[#0B0B0F]">{member.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-[#FF5A36]">{member.role}</p>
                  <p className="mt-3 text-sm text-[#6B7280] leading-relaxed">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
