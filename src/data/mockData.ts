export type Period = 'jour' | 'semaine' | 'mois' | 'annee';

export interface StatItem {
  label: string;
  value: string;
  change: string;
  positive: boolean;
}

export interface Operation {
  id: string;
  type: 'depot' | 'retrait' | 'virement';
  client: string;
  montant: number;
  date: string;
  statut: 'valide' | 'en_attente' | 'annule';
}

export interface UserRole {
  nom: string;
  role: 'Administrateur' | 'Directeur' | 'Agent';
  agence: string;
  actif: boolean;
}

export const periodLabels: Record<Period, string> = {
  jour: "Aujourd'hui",
  semaine: 'Cette semaine',
  mois: 'Ce mois',
  annee: 'Cette année',
};

export const statsByPeriod: Record<Period, StatItem[]> = {
  jour: [
    { label: 'Opérations', value: '847', change: '+12,4%', positive: true },
    { label: 'Volume traité', value: '2,4 M€', change: '+8,2%', positive: true },
    { label: 'Comptes ouverts', value: '23', change: '+5', positive: true },
    { label: 'Prêts accordés', value: '8', change: '-2', positive: false },
  ],
  semaine: [
    { label: 'Opérations', value: '5 234', change: '+9,1%', positive: true },
    { label: 'Volume traité', value: '14,8 M€', change: '+11,3%', positive: true },
    { label: 'Comptes ouverts', value: '142', change: '+18', positive: true },
    { label: 'Prêts accordés', value: '47', change: '+6', positive: true },
  ],
  mois: [
    { label: 'Opérations', value: '21 890', change: '+7,6%', positive: true },
    { label: 'Volume traité', value: '62,3 M€', change: '+14,2%', positive: true },
    { label: 'Comptes ouverts', value: '589', change: '+42', positive: true },
    { label: 'Prêts accordés', value: '198', change: '+23', positive: true },
  ],
  annee: [
    { label: 'Opérations', value: '248 560', change: '+18,9%', positive: true },
    { label: 'Volume traité', value: '742 M€', change: '+22,1%', positive: true },
    { label: 'Comptes ouverts', value: '6 842', change: '+512', positive: true },
    { label: 'Prêts accordés', value: '2 156', change: '+189', positive: true },
  ],
};

export const operationsChartData: Record<Period, { name: string; depot: number; retrait: number; virement: number }[]> = {
  jour: [
    { name: '08h', depot: 45, retrait: 32, virement: 28 },
    { name: '10h', depot: 78, retrait: 54, virement: 41 },
    { name: '12h', depot: 120, retrait: 89, virement: 67 },
    { name: '14h', depot: 95, retrait: 72, virement: 55 },
    { name: '16h', depot: 110, retrait: 85, virement: 62 },
    { name: '18h', depot: 68, retrait: 48, virement: 38 },
  ],
  semaine: [
    { name: 'Lun', depot: 420, retrait: 310, virement: 280 },
    { name: 'Mar', depot: 510, retrait: 380, virement: 320 },
    { name: 'Mer', depot: 480, retrait: 350, virement: 290 },
    { name: 'Jeu', depot: 560, retrait: 410, virement: 340 },
    { name: 'Ven', depot: 620, retrait: 460, virement: 380 },
    { name: 'Sam', depot: 280, retrait: 190, virement: 150 },
    { name: 'Dim', depot: 120, retrait: 80, virement: 60 },
  ],
  mois: [
    { name: 'S1', depot: 2100, retrait: 1580, virement: 1320 },
    { name: 'S2', depot: 2450, retrait: 1820, virement: 1480 },
    { name: 'S3', depot: 2280, retrait: 1690, virement: 1390 },
    { name: 'S4', depot: 2680, retrait: 1950, virement: 1620 },
  ],
  annee: [
    { name: 'Jan', depot: 8200, retrait: 6100, virement: 5200 },
    { name: 'Mar', depot: 9100, retrait: 6800, virement: 5800 },
    { name: 'Mai', depot: 9800, retrait: 7200, virement: 6100 },
    { name: 'Jul', depot: 8900, retrait: 6500, virement: 5600 },
    { name: 'Sep', depot: 10200, retrait: 7600, virement: 6400 },
    { name: 'Nov', depot: 10800, retrait: 8100, virement: 6800 },
  ],
};

export const accountsDistribution = [
  { name: 'Courant', value: 42, color: '#002D62' },
  { name: 'Épargne', value: 28, color: '#2E7D32' },
  { name: 'Professionnel', value: 18, color: '#0066CC' },
  { name: 'Joint', value: 12, color: '#4A90A4' },
];

export const recentOperations: Operation[] = [
  { id: 'OP-7842', type: 'virement', client: 'Marie Dupont', montant: 12500, date: '15/06/2026 14:32', statut: 'valide' },
  { id: 'OP-7841', type: 'depot', client: 'Jean Martin', montant: 3200, date: '15/06/2026 14:18', statut: 'valide' },
  { id: 'OP-7840', type: 'retrait', client: 'Sophie Bernard', montant: 850, date: '15/06/2026 13:55', statut: 'en_attente' },
  { id: 'OP-7839', type: 'virement', client: 'Pierre Leroy', montant: 45000, date: '15/06/2026 13:40', statut: 'valide' },
  { id: 'OP-7838', type: 'depot', client: 'Claire Moreau', montant: 7800, date: '15/06/2026 12:22', statut: 'valide' },
  { id: 'OP-7837', type: 'retrait', client: 'Lucas Petit', montant: 1200, date: '15/06/2026 11:08', statut: 'annule' },
];

export const usersOverview: UserRole[] = [
  { nom: 'Admin Système', role: 'Administrateur', agence: 'Siège', actif: true },
  { nom: 'Isabelle Roux', role: 'Directeur', agence: 'Paris Centre', actif: true },
  { nom: 'Thomas Girard', role: 'Agent', agence: 'Lyon Part-Dieu', actif: true },
  { nom: 'Nadia Benali', role: 'Agent', agence: 'Marseille Vieux-Port', actif: true },
  { nom: 'Marc Fontaine', role: 'Directeur', agence: 'Bordeaux', actif: false },
];

export const navItems = [
  { id: 'dashboard', label: 'Tableau de bord' },
  { id: 'operations', label: 'Opérations' },
  { id: 'comptes', label: 'Comptes' },
  { id: 'utilisateurs', label: 'Utilisateurs' },
  { id: 'prets', label: 'Prêts' },
  { id: 'rapports', label: 'Rapports' },
];
