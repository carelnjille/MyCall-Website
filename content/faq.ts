// TODO: valider les réponses définitives avec l'équipe MyCall
export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqData = {
  eyebrow: 'QUESTIONS FRÉQUENTES',
  title: 'Tout ce qu’il faut savoir avant de démarrer',
  ctaLabel: 'Poser une question',
  items: [
    {
      id: 'how-it-works',
      question: "Comment fonctionne l'agent vocal IA de MyCall au quotidien ?",
      answer:
        "Lorsqu'un client appelle votre numéro (ou lorsque votre ligne est occupée / hors horaires), l'agent vocal IA décroche instantanément avec une voix naturelle. Il répond aux questions selon vos directives, vérifie vos disponibilités pour réserver un rendez-vous, qualifie le besoin et vous transmet un résumé complet par e-mail.",
    },
    {
      id: 'setup-time',
      question: 'Quel est le délai de mise en place et combien coûte l’installation ?',
      answer:
        "L'installation est entièrement gratuite. Après un court appel de découverte pour récupérer vos horaires, services et questions fréquentes, votre agent est configuré, testé et prêt à répondre en 48 à 72 heures ouvrables.",
    },
    {
      id: 'integrations',
      question: "L'agent s'intègre-t-il à mon agenda, Gmail et mes outils existants ?",
      answer:
        'Oui. MyCall se connecte nativement à Google Agenda, Gmail, Calendly et à la majorité des outils de gestion utilisés par les PME de services (cliniques, artisans, cabinets). Vous gardez votre numéro de téléphone actuel.',
    },
    {
      id: 'security',
      question: 'Comment la sécurité et la confidentialité des données sont-elles assurées ?',
      answer:
        'Toutes les communications et transcriptions sont chiffrées en transit et au repos. Nous configurons les accès selon le principe du moindre privilège et nos pratiques sont conçues pour respecter les exigences de confidentialité au Québec (Loi 25).',
    },
    {
      id: 'fallback',
      question: "Que se passe-t-il si l'IA ne sait pas répondre ou face à une urgence ?",
      answer:
        "Nous définissons avec vous des règles strictes d'escalade : en cas d'urgence (fuite, douleur aiguë, client VIP) ou de question hors périmètre, l'agent transfère immédiatement l'appel vers la personne de garde ou recueille toutes les coordonnées pour un rappel prioritaire.",
    },
    {
      id: 'languages',
      question: 'Quelles langues et accents sont supportés ?',
      answer:
        'Nos agents maîtrisent le français (y compris les expressions et le vocabulaire courants du Québec) ainsi que l’anglais, avec détection automatique de la langue dès les premiers mots de l’appelant.',
    },
    {
      id: 'pricing-trial',
      question: "Comment fonctionne l'essai gratuit d'un mois et la tarification ?",
      answer:
        "Vous profitez d'un essai gratuit d'un mois complet sans frais d'installation et sans engagement caché. À la fin du mois d'essai, vous choisissez librement l'abonnement mensuel adapté à votre volume d'appels ou vous arrêtez sans pénalité.",
    },
  ] as FaqItem[],
};
