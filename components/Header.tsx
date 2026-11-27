'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Menu, PhoneCall, X } from 'lucide-react';
import { siteConfig } from '@/content/site';

export function Header() {
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  const isOpen = openForPath === pathname;
  const isDarkHeroOrContact = pathname === '/' || pathname === '/contact';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenForPath(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const useDarkHeaderBar = pathname === '/contact' && !isOpen;
  const useLightTextOnTop = (isDarkHeroOrContact && !scrolled && !isOpen) || useDarkHeaderBar;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          useDarkHeaderBar
            ? scrolled
              ? 'bg-[#0B0B0F]/85 backdrop-blur-lg border-b border-white/10 text-white'
              : 'bg-transparent text-white'
            : scrolled
              ? 'bg-white/85 backdrop-blur-lg border-b border-black/10 text-[#0B0B0F]'
              : useLightTextOnTop
                ? 'bg-transparent text-white'
                : 'bg-white/85 backdrop-blur-lg border-b border-black/5 text-[#0B0B0F]'
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
          {/* Logo à gauche */}
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 font-extrabold text-xl sm:text-2xl tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A36] rounded-full"
            aria-label="MyCall — Retour à l'accueil"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FF5A36] text-white">
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>{siteConfig.name}</span>
          </Link>

          {/* Menu burger à l'extrême droite, y compris sur desktop */}
          <button
            type="button"
            onClick={() => setOpenForPath(pathname)}
            aria-label="Ouvrir le menu de navigation"
            aria-expanded={isOpen}
            aria-controls="fullscreen-navigation"
            className={`inline-flex items-center justify-center h-11 w-11 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A36] ${
              useLightTextOnTop
                ? 'hover:bg-white/15 text-white'
                : 'hover:bg-black/5 text-[#0B0B0F]'
            }`}
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="fullscreen-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Menu principal"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: 'easeOut' }}
            className="fixed inset-0 z-[60] bg-[#0B0B0F] text-white flex flex-col justify-between px-6 sm:px-10 py-6 sm:py-8 overflow-y-auto"
          >
            <div className="mx-auto w-full max-w-7xl flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setOpenForPath(null)}
                className="inline-flex items-center gap-2.5 font-extrabold text-xl sm:text-2xl tracking-tight text-white"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FF5A36] text-white">
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{siteConfig.name}</span>
              </Link>

              <button
                type="button"
                onClick={() => setOpenForPath(null)}
                aria-label="Fermer le menu de navigation"
                className="inline-flex items-center justify-center h-11 w-11 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A36]"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Navigation principale" className="mx-auto w-full max-w-7xl my-auto py-10">
              <ul className="space-y-4 sm:space-y-6">
                {siteConfig.navigation.map((item, idx) => {
                  const isActive = pathname === item.href;
                  return (
                    <motion.li
                      key={item.href}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.25,
                        delay: prefersReducedMotion ? 0 : 0.04 * idx,
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpenForPath(null)}
                        className={`group inline-flex items-center gap-4 text-3xl sm:text-5xl font-extrabold tracking-tight transition-colors ${
                          isActive ? 'text-[#FF5A36]' : 'text-white hover:text-[#FF5A36]'
                        }`}
                      >
                        <span className="text-sm font-medium text-white/40 tabular-nums">
                          0{idx + 1}
                        </span>
                        <span>{item.label}</span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center gap-6 justify-between">
                <Link
                  href="/tarification"
                  onClick={() => setOpenForPath(null)}
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#FF5A36] hover:bg-[#ff6d4d] text-white font-semibold px-7 py-4 text-base transition-colors w-full sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Essai gratuit</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>

                <div className="text-sm text-gray-400 space-y-1">
                  <p>{siteConfig.email}</p>
                  <p>{siteConfig.city}</p>
                </div>
              </div>
            </nav>

            <div className="mx-auto w-full max-w-7xl text-xs text-gray-500">
              © {new Date().getFullYear()} {siteConfig.name} — Agents vocaux IA pour PME au Québec.
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
