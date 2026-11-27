// TODO: remplacer par des données réelles de l'entreprise MyCall
export const siteConfig = {
  name: 'MyCall',
  legalName: 'MyCall IA Inc.',
  tagline: 'Aucun appel manqué. Chaque appel devient une opportunité.',
  description:
    "MyCall automatise la gestion des appels des petites entreprises de services au Québec grâce à des agents vocaux IA : prise d'appels 24/7, prise de rendez-vous, réponses aux questions, envoi d'e-mails Gmail et qualification de leads.",
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://mycall.ca',
  locale: 'fr_CA',
  email: 'bonjour@mycall.ca', // TODO: remplacer par l'adresse e-mail réelle
  phone: '+1 (514) 555-0192', // TODO: remplacer par le numéro réel
  phoneHref: 'tel:+15145550192',
  city: 'Montréal, Québec, Canada',
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com' }, // TODO: remplacer par le lien LinkedIn réel
    { label: 'Instagram', href: 'https://www.instagram.com' }, // TODO: remplacer par le lien Instagram réel
  ],
  navigation: [
    { label: 'Accueil', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'À propos', href: '/a-propos' },
    { label: 'Tarification', href: '/tarification' },
    { label: 'Contact', href: '/contact' },
  ],
  hero: {
    eyebrow: 'AGENTS VOCAUX IA • QUÉBEC',
    headline: 'AUCUN APPEL MANQUÉ. CHAQUE APPEL DEVIENT UNE OPPORTUNITÉ.',
    subtitle:
      "Votre réceptionniste vocal IA répond 24 h/24, réserve vos rendez-vous, qualifie vos prospects et envoie les suivis par e-mail — installation gratuite et essai gratuit d'un mois.",
    ctaLabel: "Essai gratuit d'un mois",
    ctaHref: '/tarification',
    imageSrc: '/images/hero.svg', // TODO: remplacer par une photo réaliste /public/images/hero.jpg libre de droits
    imageAlt: "Centre d'appels moderne et service client automatisé par MyCall",
  },
  presentation: {
    text: "MyCall déploie des agents vocaux IA sur mesure pour les petites entreprises de services au Québec — cliniques dentaires, plomberie, CVC, cabinets d'avocats, centres médico-esthétiques, gestion immobilière et cliniques vétérinaires. Chaque appel est pris en charge en quelques secondes, les rendez-vous sont réservés directement à votre agenda, et les résumés arrivent automatiquement dans votre boîte Gmail.",
    ctaLabel: 'Voir la tarification',
    ctaHref: '/tarification',
  },
  positioning: {
    brand: 'MyCall',
    statement: 'Chaque appel capté. Chaque client accueilli. Sans effort.',
    subtext: 'L’agence québécoise d’agents vocaux IA pensée pour les PME de services.',
  },
} as const;
