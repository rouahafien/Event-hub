import { Utilisateur } from '../modeles/utilisateur';

export interface Compte extends Utilisateur {
  motDePasse: string;
}

// Comptes de démonstration : authentification simulée, sans sécurité réelle.
export const COMPTES: Compte[] = [
  { email: 'etudiant@iset.tn', motDePasse: 'etudiant123', nom: 'Étudiant ISET', role: 'etudiant' },
  { email: 'club@iset.tn', motDePasse: 'club123', nom: 'Club ISET', role: 'organisateur' }
];
