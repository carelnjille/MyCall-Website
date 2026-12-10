// TODO: remplacer tous les avis et témoignages d'autorité par des témoignages réels et autorisés
export interface ClientReview {
  id: string;
  stars: number;
  quote: string;
  author: string;
  role: string;
}

export interface AuthorityTestimonial {
  id: string;
  photoSrc: string;
  photoAlt: string;
  quote: string;
  author: string;
  role: string;
}

export const clientReviews: ClientReview[] = [
  {
    id: 'rev-1',
    stars: 5,
    quote:
      'Avant MyCall, on manquait au moins 8 appels par semaine quand nos hygiénistes étaient occupées. Aujourd’hui, chaque patient obtient son rendez-vous sur-le-champ.',
    author: 'Dre Camille Bouchard', // TODO: remplacer par un client réel
    role: 'Propriétaire, Clinique Dentaire Plateau (exemple)',
  },
  {
    id: 'rev-2',
    stars: 5,
    quote:
      'Sur la route toute la journée, c’était impossible de répondre. L’agent vocal qualifie les urgences de plomberie et m’envoie le résumé Gmail en 10 secondes.',
    author: 'Marc-Olivier Gagné', // TODO: remplacer par un client réel
    role: 'Maître plombier, Plomberie Rive-Sud (exemple)',
  },
  {
    id: 'rev-3',
    stars: 5,
    quote:
      'Nos clientes adorent la fluidité en français comme en anglais. Le mois d’essai gratuit nous a convaincus dès la première semaine.',
    author: 'Sophie-Anne Pelletier', // TODO: remplacer par un client réel
    role: 'Directrice, Centre Médico-Esthétique Lumière (exemple)',
  },
  {
    id: 'rev-4',
    stars: 5,
    quote:
      'Les appels pour nos immeubles sont triés entre urgences de maintenance et demandes de visite. Notre équipe gagne plus de deux heures par jour.',
    author: 'Patrick Desrosiers', // TODO: remplacer par un client réel
    role: 'Gestionnaire immobilier, Groupe Habitation Canada (exemple)',
  },
];

export const authorityTestimonials: AuthorityTestimonial[] = [
  {
    id: 'auth-1',
    photoSrc: '/images/avatars/authority-1.svg', // TODO: remplacer par une photo réelle
    photoAlt: 'Portrait de Dr Jean-François Leduc',
    quote:
      '« Dans les cliniques de proximité, l’expérience au téléphone détermine souvent si un nouveau patient reste ou appelle le concurrent suivant. Une réception vocale IA bien calibrée élimine ce point de friction sans déshumaniser l’accueil. »',
    author: 'Dr Jean-François Leduc', // TODO: remplacer par une autorité réelle
    role: 'Conseiller en gestion de cliniques santé, Ontario (exemple)',
  },
  {
    id: 'auth-2',
    photoSrc: '/images/avatars/authority-2.svg', // TODO: remplacer par une photo réelle
    photoAlt: 'Portrait de Me Nathalie Simard',
    quote:
      '« Pour un cabinet indépendant ou une entreprise de services professionnels, capter et qualifier chaque premier appel tout en gardant un suivi écrit structuré change directement le taux de conversion. »',
    author: 'Me Nathalie Simard', // TODO: remplacer par une autorité réelle
    role: 'Associée & consultante en transformation PME (exemple)',
  },
  {
    id: 'auth-3',
    photoSrc: '/images/avatars/authority-3.svg', // TODO: remplacer par une photo réelle
    photoAlt: 'Portrait de Benoît Caron',
    quote:
      '« Les entrepreneurs en plomberie et CVC perdent des milliers de dollars en contrats simplement parce qu’ils sont sur un chantier. L’automatisation vocale devient un avantage compétitif incontournable au Canada. »',
    author: 'Benoît Caron', // TODO: remplacer par une autorité réelle
    role: 'Directeur opérations, Réseau Artisans & Bâtiment (exemple)',
  },
];
