import { Injectable, signal, computed } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';

@Injectable({ providedIn: 'root' })
export class Session {
  private readonly _utilisateur = signal<Utilisateur | null>(null);
  readonly utilisateur = this._utilisateur.asReadonly();
  readonly estConnecte = computed(() => this._utilisateur() !== null);
  readonly role = computed(() => this._utilisateur()?.role ?? null);

  connecter(email: string, motDePasse: string): boolean {
    if (email === 'etudiant@iset.tn' && motDePasse === 'etudiant123') {
      this._utilisateur.set({ email, nom: 'Yassine Ben Ali', role: 'etudiant' });
      return true;
    }
    if (email === 'club@iset.tn' && motDePasse === 'club123') {
      this._utilisateur.set({ email, nom: 'Club ISET', role: 'organisateur' });
      return true;
    }
    return false;
  }

  deconnecter(): void {
    this._utilisateur.set(null);
  }
}
