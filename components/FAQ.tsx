'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CornerDownRight, Plus } from 'lucide-react';
import { faqData } from '@/content/faq';
import { SectionHeading } from './SectionHeading';

interface FAQProps {
  contactHref?: string;
}

export function FAQ({ contactHref = '#contact' }: FAQProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section aria-label="Questions fréquentes" className="py-20 sm:py-28 px-5 sm:px-8 bg-white">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <SectionHeading eyebrow={faqData.eyebrow} title={faqData.title} />

          {/* Bouton orange en pilule avec icône flèche coudée */}
          <Link
            href={contactHref}
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FF5A36] hover:bg-[#e94d2b] text-white font-semibold px-6 py-3.5 text-sm sm:text-base transition-colors shrink-0 w-full sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0B0F]"
          >
            <CornerDownRight className="h-4 w-4" aria-hidden="true" />
            <span>{faqData.ctaLabel}</span>
          </Link>
        </div>

        <div className="mt-10 sm:mt-12 border-t border-black/12">
          {faqData.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id} className="border-b border-black/12">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A36] rounded-lg"
                  >
                    <span className="text-base sm:text-lg font-semibold text-[#0B0B0F] group-hover:text-[#FF5A36] transition-colors">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`text-[#FF5A36] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-45' : 'rotate-0'
                      }`}
                    >
                      <Plus className="h-6 w-6" />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-10 text-sm sm:text-base text-[#6B7280] leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
