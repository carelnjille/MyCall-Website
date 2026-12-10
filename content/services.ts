// TODO: remplacer les visuels et métriques d'exemple par des données réelles
export interface ServiceCarouselItem {
  id: string;
  emoji: string;
  badgeLabel: string;
  promiseTitle: string;
  featureDescription: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ServiceGridItem {
  id: string;
  emoji: string;
  iconName:
    | 'phone'
    | 'calendar'
    | 'message-square'
    | 'mail'
    | 'target'
    | 'shield'
    | 'clock'
    | 'globe'
    | 'repeat'
    | 'wrench'
    | 'stethoscope'
    | 'scale'
    | 'building'
    | 'sparkles';
  title: string;
  description: string;
}

export interface ServicesPageSection {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  items: ServiceGridItem[];
}

export const homeServicesCarousel: ServiceCarouselItem[] = [
  {
    id: 'call-answering',
    emoji: '📞',
    badgeLabel: "Prise d'appels",
    promiseTitle: 'Fini les appels perdus, même à 2 h du matin.',
    featureDescription:
      'L’agent répond instantanément 24 h/24, 7 j/7 et transmet un résumé complet par e-mail ou SMS.',
    imageSrc: '/images/services/service-1.svg',
    imageAlt: "Prise d'appels automatisée 24/7 par agent vocal IA",
  },
  {
    id: 'booking',
    emoji: '📅',
    badgeLabel: 'Réservation de rendez-vous',
    promiseTitle: 'Votre agenda se remplit pendant que vous travaillez.',
    featureDescription:
      'Synchronisation en temps réel avec Google Agenda ou votre logiciel métier pour proposer vos vrais créneaux.',
    imageSrc: '/images/services/service-2.svg',
    imageAlt: 'Réservation automatique de rendez-vous dans votre agenda',
  },
  {
    id: 'faq-answers',
    emoji: '💬',
    badgeLabel: 'Réponses aux questions',
    promiseTitle: 'Des réponses justes dès la première seconde.',
    featureDescription:
      'Horaires, tarifs, zones desservies, préparation de visite : l’agent répond avec exactitude selon votre base de connaissances.',
    imageSrc: '/images/services/service-3.svg',
    imageAlt: 'Réponses instantanées aux questions fréquentes des clients',
  },
  {
    id: 'gmail-followup',
    emoji: '✉️',
    badgeLabel: "Envoi d'e-mails Gmail",
    promiseTitle: 'Chaque appel déclenche un suivi impeccablement rédigé.',
    featureDescription:
      'Envoi automatique de confirmations, formulaires d’admission ou comptes rendus directement via votre Gmail.',
    imageSrc: '/images/services/service-4.svg',
    imageAlt: "Envoi automatisé d'e-mails via Gmail après chaque appel",
  },
  {
    id: 'lead-qualification',
    emoji: '🎯',
    badgeLabel: 'Qualification de leads',
    promiseTitle: 'Ne rappelez plus jamais un mauvais prospect en priorité.',
    featureDescription:
      'L’IA pose vos questions clés (budget, urgence, secteur) et classe les demandes chaudes en haut de votre pile.',
    imageSrc: '/images/services/service-5.svg',
    imageAlt: 'Qualification intelligente des prospects par téléphone',
  },
  {
    id: 'emergency-routing',
    emoji: '⚡',
    badgeLabel: 'Transfert des urgences',
    promiseTitle: 'Les vraies urgences vous joignent sans détour.',
    featureDescription:
      'Détection intelligente d’une fuite majeure, d’une panne CVC ou d’une urgence dentaire avec transfert immédiat au technicien de garde.',
    imageSrc: '/images/services/service-6.svg',
    imageAlt: 'Transfert intelligent des appels urgents',
  },
];

export const servicesPageSections: ServicesPageSection[] = [
  {
    id: 'best-services',
    eyebrow: 'NOS MEILLEURS SERVICES',
    title: 'Nos meilleurs services',
    subtitle:
      'Les automatisations téléphoniques qui génèrent un retour sur investissement dès le premier mois.',
    items: [
      {
        id: 'best-1',
        emoji: '📞',
        iconName: 'phone',
        title: "Réception d'appels 24/7",
        description:
          'Zéro boîte vocale froide : chaque client est accueilli chaleureusement dès la première sonnerie, soir et week-end inclus.',
      },
      {
        id: 'best-2',
        emoji: '📅',
        iconName: 'calendar',
        title: 'Prise et modification de rendez-vous',
        description:
          'Réservation, report ou annulation directement dans votre calendrier avec envoi automatique de la confirmation.',
      },
      {
        id: 'best-3',
        emoji: '🎯',
        iconName: 'target',
        title: 'Qualification de leads entrants',
        description:
          'Collecte structurée des coordonnées, du besoin, de l’adresse et du degré d’urgence avant transmission à votre équipe.',
      },
      {
        id: 'best-4',
        emoji: '✉️',
        iconName: 'mail',
        title: 'Suivis et résumés via Gmail',
        description:
          'Compte rendu clair dans votre boîte de réception et e-mail de suivi envoyé au client dès la fin de la conversation.',
      },
    ],
  },
  {
    id: 'most-used-features',
    eyebrow: 'FONCTIONNALITÉS CLÉS',
    title: 'Nos fonctionnalités les plus utilisées',
    subtitle:
      'Des briques fiables et transparentes pensées pour s’intégrer à votre quotidien sans changer vos habitudes.',
    items: [
      {
        id: 'feat-1',
        emoji: '🌐',
        iconName: 'globe',
        title: 'Bilingue français & anglais canadien',
        description:
          'Compréhension naturelle des accents et expressions du Canada, avec bascule fluide entre français et anglais.',
      },
      {
        id: 'feat-2',
        emoji: '⚡',
        iconName: 'repeat',
        title: 'Transfert conditionnel intelligent',
        description:
          'Achemine les appels urgents ou VIP vers votre cellulaire et gère tout le reste en autonomie.',
      },
      {
        id: 'feat-3',
        emoji: '💬',
        iconName: 'message-square',
        title: 'Base de connaissances sur mesure',
        description:
          'Entraîné sur vos tarifs, politiques d’annulation, garanties et procédures propres à votre entreprise.',
      },
      {
        id: 'feat-4',
        emoji: '🔒',
        iconName: 'shield',
        title: 'Journalisation et confidentialité',
        description:
          'Transcriptions horodatées, contrôle des accès et pratiques alignées avec les lois canadiennes sur la confidentialité (LPRPDE / Loi 25).',
      },
      {
        id: 'feat-5',
        emoji: '🕒',
        iconName: 'clock',
        title: 'Gestion des débordements',
        description:
          'Prend le relais automatiquement si votre réception est occupée ou après 3 sonneries sans réponse.',
      },
      {
        id: 'feat-6',
        emoji: '✨',
        iconName: 'sparkles',
        title: 'Voix naturelle ultra-faible latence',
        description:
          'Échanges fluides avec gestion des interruptions, sans ton robotique ni longs silences gênants.',
      },
    ],
  },
  {
    id: 'most-used-services',
    eyebrow: 'PAR SECTEUR D’ACTIVITÉ',
    title: 'Nos services les plus utilisés',
    subtitle:
      'Des agents vocaux calibrés pour les réalités des petites entreprises de services au Canada.',
    items: [
      {
        id: 'sector-1',
        emoji: '🦷',
        iconName: 'stethoscope',
        title: 'Cliniques dentaires, vétérinaires & médico-esthétiques',
        description:
          'Confirmation de rendez-vous, triage des douleurs ou urgences et réponses aux questions pré-consultation.',
      },
      {
        id: 'sector-2',
        emoji: '🔧',
        iconName: 'wrench',
        title: 'Plomberie, CVC & entrepreneurs spécialisés',
        description:
          'Capture des demandes d’intervention pendant que vous êtes sur un chantier ou sous un évier.',
      },
      {
        id: 'sector-3',
        emoji: '⚖️',
        iconName: 'scale',
        title: "Cabinets d'avocats & notaires",
        description:
          'Pré-qualification confidentielle des nouveaux dossiers et planification des consultations initiales.',
      },
      {
        id: 'sector-4',
        emoji: '🏢',
        iconName: 'building',
        title: 'Gestion immobilière',
        description:
          'Réception des requêtes de maintenance locataires, classement par priorité et coordination des visites.',
      },
    ],
  },
];
