// TODO: remplacer par les vrais membres de l'équipe MyCall
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoSrc: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: 'member-1',
    name: 'Marc-Antoine Tremblay', // TODO: remplacer
    role: 'Co-fondateur & Stratégie produit',
    bio: 'Conçoit l’expérience conversationnelle des agents et accompagne les PME canadiennes dans leur déploiement.',
    photoSrc: '/images/avatars/team-1.svg',
  },
  {
    id: 'member-2',
    name: 'Élodie Gagnon', // TODO: remplacer
    role: 'Co-fondatrice & Architecture IA',
    bio: 'Spécialiste en synthèse vocale et intégrations temps réel (agendas, téléphonie IP et automatisation Gmail).',
    photoSrc: '/images/avatars/team-2.svg',
  },
  {
    id: 'member-3',
    name: 'Lucas Bélanger', // TODO: remplacer
    role: 'Responsable intégration & succès client',
    bio: 'Assure l’installation gratuite en 48 h et ajuste chaque script selon les retours réels de vos appelants.',
    photoSrc: '/images/avatars/team-3.svg',
  },
];
