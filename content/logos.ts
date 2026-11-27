// TODO: remplacer par des logos réels et autorisés (médias, partenaires IA, entreprises clientes)
export interface PartnerLogo {
  id: string;
  name: string;
  category: 'media' | 'ai' | 'enterprise';
  src: string;
}

export const partnerLogos: PartnerLogo[] = [
  {
    id: 'radio-quebec',
    name: 'Média Québec Tech',
    category: 'media',
    src: '/logos/logo-media-1.svg',
  },
  {
    id: 'mistral-partner',
    name: 'VoiceAI Labs',
    category: 'ai',
    src: '/logos/logo-ai-1.svg',
  },
  {
    id: 'montreal-business',
    name: 'Journal PME Montréal',
    category: 'media',
    src: '/logos/logo-media-2.svg',
  },
  {
    id: 'cloud-telephony',
    name: 'NordicCloud Tel',
    category: 'enterprise',
    src: '/logos/logo-ent-1.svg',
  },
  {
    id: 'neural-speech',
    name: 'SynthèseIA',
    category: 'ai',
    src: '/logos/logo-ai-2.svg',
  },
  {
    id: 'global-ops',
    name: 'Atlas Services',
    category: 'enterprise',
    src: '/logos/logo-ent-2.svg',
  },
];
