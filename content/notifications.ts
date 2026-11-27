// TODO: remplacer par des notifications réelles ou captures d'événements clients
export interface PhoneNotificationItem {
  id: string;
  sender: string;
  time: string;
  title: string;
  message: string;
  badgeText: string;
  badgeBg: string;
}

export const phoneNotifications: PhoneNotificationItem[] = [
  {
    id: 'notif-1',
    sender: 'MyCall • Réception',
    time: "Aujourd'hui 09:17",
    title: 'Appel reçu',
    message: "Un nouveau client vient d'appeler, résumé prêt dans votre boîte de réception.",
    badgeText: '📞',
    badgeBg: '#FF5A36',
  },
  {
    id: 'notif-2',
    sender: 'MyCall • Agenda',
    time: "Aujourd'hui 10:42",
    title: 'Réservation faite',
    message: 'Rendez-vous confirmé jeudi à 14 h pour un entretien complet.',
    badgeText: '📅',
    badgeBg: '#0B0B0F',
  },
  {
    id: 'notif-3',
    sender: 'MyCall • Gmail',
    time: "Aujourd'hui 11:05",
    title: 'E-mail envoyé',
    message: 'Confirmation et informations pratiques envoyées automatiquement à votre client.',
    badgeText: '✉️',
    badgeBg: '#10B981',
  },
  {
    id: 'notif-4',
    sender: 'MyCall • Qualification',
    time: "Aujourd'hui 14:28",
    title: 'Lead qualifié',
    message: 'Demande de soumission validée (Montréal) — urgence élevée, fiche prête.',
    badgeText: '🎯',
    badgeBg: '#3B82F6',
  },
];
