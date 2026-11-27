// TODO: remplacer par des données réelles vérifiées
export interface TrustData {
  statusLabel: string;
  rating: string;
  maxRating: string;
  starsCount: number;
  mention: string;
}

export const trustData: TrustData = {
  statusLabel: 'Excellent',
  rating: '4,8',
  maxRating: '5',
  starsCount: 5,
  // TODO: remplacer par le chiffre réel d'entreprises accompagnées
  mention: 'Ils nous font confiance — +120 entreprises de services au Québec',
};
