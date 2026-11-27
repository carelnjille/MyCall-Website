'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { phoneNotifications } from '@/content/notifications';
import { SectionHeading } from './SectionHeading';

export function NotificationPhone() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % phoneNotifications.length);
    }, 3600);
    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  const currentNotif = phoneNotifications[activeIndex];
  const nextNotif = phoneNotifications[(activeIndex + 1) % phoneNotifications.length];

  return (
    <section
      aria-label="Aperçu des notifications en temps réel"
      className="py-20 sm:py-28 px-5 sm:px-8 bg-white"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12 sm:mb-16">
          <SectionHeading
            eyebrow="EN TEMPS RÉEL"
            title="Chaque appel génère une action claire dans votre poche"
            subtitle="Pendant que votre agent vocal gère l'appel, vous recevez l'essentiel instantanément."
            align="center"
          />
        </div>

        {/* Cadre arrière en dégradé chaud pour révéler la transparence floutée de l'écran */}
        <div className="relative mx-auto max-w-3xl rounded-[32px] overflow-hidden px-4 sm:px-10 pt-10 sm:pt-14 pb-0 bg-gradient-to-br from-[#F3EFEA] via-[#E89E84] to-[#FF5A36] shadow-xl">
          <div
            className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/40 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#0B0B0F]/25 blur-3xl"
            aria-hidden="true"
          />

          {/* Téléphone style iPhone 15 (cadre noir, Dynamic Island, écran flou translucide) */}
          <div className="relative mx-auto max-w-[330px] sm:max-w-[360px] rounded-t-[48px] border-x-[10px] border-t-[10px] border-[#0B0B0F] bg-[#0B0B0F]/30 backdrop-blur-2xl shadow-2xl pt-4 pb-12 px-4 sm:px-5">
            {/* Reflet subtil sur le cadre */}
            <div
              className="pointer-events-none absolute inset-0 rounded-t-[38px] ring-1 ring-inset ring-white/25"
              aria-hidden="true"
            />

            {/* Dynamic Island */}
            <div
              className="mx-auto w-28 h-7 rounded-full bg-[#0B0B0F] flex items-center justify-end px-2.5"
              aria-hidden="true"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#1C2541] ring-1 ring-white/10" />
            </div>

            {/* Grosse heure en haut */}
            <div className="mt-7 text-center select-none">
              <p className="text-6xl sm:text-7xl font-bold tracking-tight text-white drop-shadow-sm tabular-nums">
                10:45
              </p>
            </div>

            {/* Pile de cartes de notification blanches arrondies */}
            <div className="relative mt-8 min-h-[152px]">
              {/* Deuxième carte plus fine visible derrière */}
              <div
                aria-hidden="true"
                className="absolute inset-x-3 -bottom-2.5 h-16 rounded-[20px] bg-white/75 backdrop-blur-md shadow-md scale-[0.95] rotate-[1.2deg] transition-transform duration-500"
              />
              <span className="sr-only">Prochaine notification : {nextNotif.title}</span>

              {/* Carte principale animée */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentNotif.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 18, scale: 0.96, rotate: -1.2 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -14, scale: 0.97, rotate: 1 }
                  }
                  transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: 'easeOut' }}
                  className="relative z-10 rounded-[22px] bg-white p-4 sm:p-5 shadow-xl text-[#0B0B0F]"
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className="h-11 w-11 rounded-full flex items-center justify-center text-lg shrink-0 shadow-inner"
                      style={{ backgroundColor: currentNotif.badgeBg, color: '#FFFFFF' }}
                      aria-hidden="true"
                    >
                      {currentNotif.badgeText}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-[#0B0B0F] truncate">
                          {currentNotif.sender}
                        </span>
                        <span className="text-[#6B7280] shrink-0">{currentNotif.time}</span>
                      </div>
                      <p className="mt-1 text-sm font-bold text-[#0B0B0F]">{currentNotif.title}</p>
                      <p className="mt-0.5 text-xs sm:text-sm text-[#4B5563] leading-snug">
                        {currentNotif.message}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Signature dans la zone translucide inférieure */}
            <div className="mt-10 text-center text-white select-none">
              <p className="text-2xl font-extrabold tracking-tight">MyCall®</p>
              <p className="mt-1 text-xs font-medium text-white/85">Temps réel</p>
              <p className="text-xs font-medium text-white/75">Réception IA 24/7</p>
            </div>

            {/* Points interactifs pour parcourir manuellement */}
            <div className="mt-6 flex items-center justify-center gap-2">
              {phoneNotifications.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Afficher la notification : ${item.title}`}
                  aria-current={idx === activeIndex ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    idx === activeIndex ? 'w-6 bg-white' : 'w-2 bg-white/45 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
