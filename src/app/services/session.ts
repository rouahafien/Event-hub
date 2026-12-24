import { computed, effect, Injectable, signal } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';

@Injectable({ providedIn: 'root' })
export class Session {
  private utilisateurSignal = signal<Utilisateur | null>(null);
  readonly utilisateur = this.utilisateurSignal.asReadonly();
  readonly estConnecte = computed(() => this.utilisateurSignal() !== null);
  readonly role = computed(() => this.utilisateurSignal()?.role ?? null);

  constructor() {
    try {
      const sauvegarde = localStorage.getItem('eventhub_session');
      if (sauvegarde) this.utilisateurSignal.set(JSON.parse(sauvegarde));
    } catch {
      this.utilisateurSignal.set(null);
    }

    effect(() => {
      try {
        const utilisateur = this.utilisateurSignal();
        if (utilisateur) localStorage.setItem('eventhub_session', JSON.stringify(utilisateur));
        else localStorage.removeItem('eventhub_session');
      } catch {
      }
    });
  }

  connecter(email: string, motDePasse: string): boolean {
    if (email === 'etudiant@iset.tn' && motDePasse === 'etudiant123') {
      this.utilisateurSignal.set({ email, nom: 'Étudiant ISET', role: 'etudiant' });
      return true;
    }
    if (email === 'club@iset.tn' && motDePasse === 'club123') {
      this.utilisateurSignal.set({ email, nom: 'Club ISET', role: 'organisateur' });
      return true;
    }
    return false;
  }

  deconnecter(): void {
    this.utilisateurSignal.set(null);
  }
}
