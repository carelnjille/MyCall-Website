// TODO: remplacer par des données réelles vérifiées
export interface StatItem {
  id: string;
  value: number;
  suffix: '+' | '%';
  title: string;
  description: string;
}

export const statsData: StatItem[] = [
  {
    id: 'businesses',
    value: 120,
    suffix: '+',
    title: 'Entreprises actives au Québec',
    description:
      'Cliniques, artisans, cabinets et gestionnaires qui ne laissent plus sonner dans le vide.',
  },
  {
    id: 'daily-calls',
    value: 1450,
    suffix: '+',
    title: 'Appels et opportunités gérés par jour',
    description:
      'Demandes qualifiées, rendez-vous réservés et messages transmis sans temps d’attente.',
  },
  {
    id: 'satisfaction',
    value: 98,
    suffix: '%',
    title: 'Satisfaction des appelants',
    description:
      'Une voix chaleureuse, naturelle en français québécois comme en anglais.',
  },
  {
    id: 'monthly-minutes',
    value: 45000,
    suffix: '+',
    title: 'Minutes d’appels automatisées par mois',
    description:
      'Des centaines d’heures libérées chaque mois pour vos équipes sur le terrain.',
  },
];
