'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, CornerDownRight, Loader2 } from 'lucide-react';
import { contactContent } from '@/content/contact';
import { SectionHeading } from './SectionHeading';

const contactFormSchema = z.object({
  name: z.string().trim().min(2, 'Veuillez entrer votre nom (2 caractères minimum).'),
  email: z.string().trim().email('Veuillez entrer une adresse e-mail valide.'),
  phone: z.string().trim().optional(),
  company: z.string().trim().optional(),
  message: z
    .string()
    .trim()
    .min(10, 'Veuillez préciser votre message (10 caractères minimum).'),
  website: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

interface ContactFormProps {
  defaultPlan?: string;
  titleAs?: 'h1' | 'h2';
}

export function ContactForm({ defaultPlan, titleAs = 'h2' }: ContactFormProps) {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      company: '',
      message: defaultPlan
        ? `Bonjour, je souhaite activer mon essai gratuit d'un mois avec le forfait ${defaultPlan}.`
        : '',
      website: '',
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitStatus('idle');
    setServerError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const payload = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !payload.ok) {
        setSubmitStatus('error');
        setServerError(payload.error || "Impossible d'envoyer le message. Veuillez réessayer.");
        return;
      }

      setSubmitStatus('success');
      reset({ name: '', email: '', phone: '', company: '', message: '', website: '' });
    } catch {
      setSubmitStatus('error');
      setServerError('Erreur réseau. Veuillez vérifier votre connexion et réessayer.');
    }
  };

  return (
    <section
      id="contact"
      aria-label="Formulaire de contact"
      className="relative bg-[#0B0B0F] text-white py-20 sm:py-28 px-5 sm:px-8 overflow-hidden"
    >
      {/* Halo discret */}
      <div
        className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-[#FF5A36]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Colonne gauche : étiquette, grand titre blanc, paragraphe gris, personne-contact */}
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow={contactContent.eyebrow}
            title={contactContent.title}
            subtitle={contactContent.description}
            theme="dark"
            titleAs={titleAs}
          />

          <div className="mt-10 flex items-center gap-4">
            <div className="relative h-14 w-14 rounded-full overflow-hidden border border-white/15 shrink-0 bg-white/10">
              <Image
                src={contactContent.contactPerson.avatarSrc}
                alt={contactContent.contactPerson.name}
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-bold text-white text-base">
                {contactContent.contactPerson.name}
              </p>
              <p className="text-sm text-[#9CA3AF]">{contactContent.contactPerson.role}</p>
            </div>
          </div>
        </div>

        {/* Colonne droite : formulaire à champs soulignés */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-7">
            {/* Champ honeypot anti-spam */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Site web</label>
              <input
                id="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                {...register('website')}
              />
            </div>

            <div>
              <label htmlFor="contact-name" className="block text-sm text-[#9CA3AF] mb-1">
                Nom *
              </label>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                aria-invalid={errors.name ? 'true' : 'false'}
                className="w-full bg-transparent border-b border-white/25 focus:border-[#FF5A36] py-3 text-base text-white placeholder:text-white/30 focus:outline-none transition-colors"
                placeholder="Votre nom complet"
                {...register('name')}
              />
              {errors.name ? (
                <p role="alert" className="mt-1.5 text-xs text-[#FF5A36]">
                  {errors.name.message}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm text-[#9CA3AF] mb-1">
                E-mail *
              </label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                aria-invalid={errors.email ? 'true' : 'false'}
                className="w-full bg-transparent border-b border-white/25 focus:border-[#FF5A36] py-3 text-base text-white placeholder:text-white/30 focus:outline-none transition-colors"
                placeholder="vous@entreprise.ca"
                {...register('email')}
              />
              {errors.email ? (
                <p role="alert" className="mt-1.5 text-xs text-[#FF5A36]">
                  {errors.email.message}
                </p>
              ) : null}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
              <div>
                <label htmlFor="contact-phone" className="block text-sm text-[#9CA3AF] mb-1">
                  Téléphone
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  autoComplete="tel"
                  className="w-full bg-transparent border-b border-white/25 focus:border-[#FF5A36] py-3 text-base text-white placeholder:text-white/30 focus:outline-none transition-colors"
                  placeholder="(613) 555-0192"
                  {...register('phone')}
                />
              </div>

              <div>
                <label htmlFor="contact-company" className="block text-sm text-[#9CA3AF] mb-1">
                  Entreprise
                </label>
                <input
                  id="contact-company"
                  type="text"
                  autoComplete="organization"
                  className="w-full bg-transparent border-b border-white/25 focus:border-[#FF5A36] py-3 text-base text-white placeholder:text-white/30 focus:outline-none transition-colors"
                  placeholder="Nom de votre entreprise"
                  {...register('company')}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm text-[#9CA3AF] mb-1">
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                aria-invalid={errors.message ? 'true' : 'false'}
                className="w-full bg-transparent border-b border-white/25 focus:border-[#FF5A36] py-3 text-base text-white placeholder:text-white/30 focus:outline-none transition-colors resize-y"
                placeholder="Parlez-nous de vos appels, de votre secteur et de vos outils (agenda, Gmail)..."
                {...register('message')}
              />
              {errors.message ? (
                <p role="alert" className="mt-1.5 text-xs text-[#FF5A36]">
                  {errors.message.message}
                </p>
              ) : null}
            </div>

            {submitStatus === 'success' ? (
              <div
                role="status"
                className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 flex items-center gap-3 text-sm text-emerald-200"
              >
                <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>
                  Merci ! Votre message a bien été envoyé. Notre équipe vous contactera rapidement.
                </span>
              </div>
            ) : null}

            {submitStatus === 'error' && serverError ? (
              <div
                role="alert"
                className="rounded-2xl border border-[#FF5A36]/40 bg-[#FF5A36]/10 p-4 text-sm text-[#FFD2C7]"
              >
                {serverError}
              </div>
            ) : null}

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="group inline-flex items-center gap-3 text-lg font-semibold text-white hover:text-[#FF5A36] disabled:opacity-60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A36] rounded-full py-2"
              >
                {isSubmitting ? (
                  <Loader2 className="h-5 w-5 text-[#FF5A36] animate-spin" aria-hidden="true" />
                ) : (
                  <CornerDownRight
                    className="h-5 w-5 text-[#FF5A36] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                )}
                <span>{isSubmitting ? 'Envoi en cours...' : contactContent.submitLabel}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
