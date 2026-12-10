// TODO: remplacer par l'histoire réelle et les membres réels de l'équipe MyCall
export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
}

export const aboutContent = {
  eyebrow: 'À PROPOS DE MYCALL',
  title: 'Née à Ottawa pour libérer les PME canadiennes du téléphone manqué',
  intro:
    "Chez MyCall, nous bâtissons des agents vocaux IA fiables, chaleureux et simples à déployer pour que les petites entreprises de services puissent se concentrer sur leur métier sans jamais perdre un client.",
  timelineTitle: 'Notre histoire',
  timelineSubtitle:
    'Une trajectoire guidée par un constat terrain : chaque appel manqué coûte un client.',
  // TODO: remplacer les jalons d'exemple par l'histoire réelle de MyCall
  timeline: [
    {
      year: '2024',
      title: 'Le constat sur le terrain (exemple)',
      description:
        'En échangeant avec des cliniques dentaires et des entrepreneurs en plomberie à Ottawa, nous réalisons que près d’un appel sur trois reste sans réponse aux heures de pointe.',
    },
    {
      year: '2025',
      title: 'Premiers agents vocaux bilingues (exemple)',
      description:
        'Développement de notre moteur conversationnel bilingue (français et anglais canadiens), couplé à la prise de rendez-vous temps réel et aux résumés Gmail.',
    },
    {
      year: '2026',
      title: 'Déploiement partout au Canada (exemple)',
      description:
        'MyCall accompagne désormais des dizaines de PME de services avec installation gratuite et un mois d’essai sans risque.',
    },
  ] as TimelineMilestone[],
  servicesSummary: {
    eyebrow: 'CE QUE NOUS AUTOMATISONS',
    title: 'Des agents vocaux pensés pour vos opérations',
    subtitle:
      'De la première sonnerie à la confirmation dans votre boîte Gmail, tout est orchestré automatiquement.',
    ctaLabel: 'Explorer tous nos services',
    ctaHref: '/services',
  },
};

export { teamMembers, type TeamMember } from './team';
