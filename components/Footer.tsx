import React from 'react';
import Link from 'next/link';
import { PhoneCall } from 'lucide-react';
import { siteConfig } from '@/content/site';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0B0F] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Logo + positionnement */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-extrabold text-2xl tracking-tight text-white"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FF5A36] text-white">
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>{siteConfig.name}</span>
            </Link>
            <p className="text-gray-400 text-sm sm:text-base max-w-sm leading-relaxed">
              {siteConfig.positioning.subtext} {siteConfig.tagline}
            </p>
          </div>

          {/* Colonnes de liens */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-400">
                Pages
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {siteConfig.navigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-gray-300 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-400">
                Services
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-gray-300">
                <li>
                  <Link href="/services" className="hover:text-white transition-colors">
                    Prise d&apos;appels 24/7
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-white transition-colors">
                    Réservation de rendez-vous
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-white transition-colors">
                    Suivi Gmail automatique
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-white transition-colors">
                    Qualification de leads
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-400">
                Contact
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-gray-300">
                <li>
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-white transition-colors">
                    {siteConfig.email}
                  </a>
                </li>
                <li>
                  <a href={siteConfig.phoneHref} className="hover:text-white transition-colors">
                    {siteConfig.phone}
                  </a>
                </li>
                <li className="text-gray-400">{siteConfig.city}</li>
                <li className="pt-2 flex items-center gap-4">
                  {siteConfig.social.map((soc) => (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-[#FF5A36] transition-colors font-medium"
                    >
                      {soc.label}
                    </a>
                  ))}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-gray-400">
          <p>
            © {currentYear} {siteConfig.name}. Tous droits réservés.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/mentions-legales" className="hover:text-white transition-colors">
              Mentions légales
            </Link>
            <Link href="/confidentialite" className="hover:text-white transition-colors">
              Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
