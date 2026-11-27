// TODO: valider les tarifs définitifs et les inclusions avec l'équipe MyCall
export interface PricingPlan {
  id: string;
  name: string;
  tierLevel: 1 | 2 | 3;
  price: number;
  currency: string;
  periodLabel: string;
  popular?: boolean;
  popularBadge?: string;
  ctaLabel: string;
  includesHeader: string;
  features: string[];
  footnote: string;
}

export const pricingIntro = {
  eyebrow: 'TARIFICATION TRANSPARENTE',
  title: 'Des forfaits clairs pour ne plus jamais manquer un appel',
  subtitle:
    "Installation gratuite sur mesure, essai gratuit d'un mois complet et aucun engagement caché.",
  highlights: ['Installation gratuite', "Essai gratuit d'un mois", 'Sans engagement caché'],
};

export const pricingPlans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    tierLevel: 1,
    price: 149, // TODO: valider ce tarif d'exemple
    currency: '$',
    periodLabel: '/ mois',
    ctaLabel: 'Essai gratuit',
    includesHeader: 'Inclus dans Starter :',
    features: [
      '1 agent vocal IA dédié 24 h/24, 7 j/7',
      "Jusqu'à 300 minutes d'appels / mois",
      'Réponses aux questions fréquentes de votre entreprise',
      'Envoi automatique des résumés par Gmail',
      'Qualification des demandes de base',
      'Support par e-mail (français & anglais)',
    ],
    footnote: 'Des limites s’appliquent',
  },
  {
    id: 'pro',
    name: 'Pro',
    tierLevel: 2,
    price: 299, // TODO: valider ce tarif d'exemple
    currency: '$',
    periodLabel: '/ mois',
    popular: true,
    popularBadge: 'Populaire',
    ctaLabel: 'Commencer l’essai gratuit',
    includesHeader: 'Tout dans Starter et :',
    features: [
      'Jusqu’à 2 agents vocaux IA (français / anglais)',
      "Jusqu'à 1 000 minutes d'appels / mois",
      'Réservation directe dans Google Agenda ou Calendly',
      'Envoi automatique de confirmations par e-mail',
      'Transfert intelligent des appels urgents',
      'Tableau de suivi mensuel & support prioritaire',
    ],
    footnote: 'Des limites s’appliquent',
  },
  {
    id: 'business',
    name: 'Business',
    tierLevel: 3,
    price: 499, // TODO: valider ce tarif d'exemple
    currency: '$',
    periodLabel: '/ mois',
    ctaLabel: 'Essai gratuit',
    includesHeader: 'Tout dans Pro et :',
    features: [
      'Agents vocaux multi-lignes & multi-succursales',
      "Jusqu'à 3 000 minutes d'appels / mois",
      'Intégrations CRM et logiciels métier sur mesure',
      'Qualification avancée avec routage par équipe',
      'Optimisation continue des scripts chaque mois',
      'Accompagnement dédié au Québec',
    ],
    footnote: 'Des limites s’appliquent',
  },
];
