import { effect, Injectable, signal } from '@angular/core';
import { EVENEMENTS_INITIAUX } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

@Injectable({ providedIn: 'root' })
export class Evenements {
  private evenementsSignal = signal<Evenement[]>(this.charger());
  readonly evenements = this.evenementsSignal.asReadonly();

  constructor() {
    effect(() => {
      try {
        localStorage.setItem('eventhub_evenements', JSON.stringify(this.evenementsSignal()));
      } catch {
        // Les événements restent en mémoire si localStorage est bloqué.
      }
    });
  }

  private charger(): Evenement[] {
    try {
      const sauvegarde = localStorage.getItem('eventhub_evenements');
      if (sauvegarde) {
        // JSON transforme les dates en texte : on recrée des objets Date.
        return (JSON.parse(sauvegarde) as Evenement[]).map(e => ({ ...e, date: new Date(e.date) }));
      }
    } catch {
      // Sauvegarde illisible : on repart du jeu de données initial.
    }
    return EVENEMENTS_INITIAUX;
  }

  parId(id: number): Evenement | undefined {
    return this.evenementsSignal().find(evenement => evenement.id === id);
  }

  ajouter(evenement: Evenement): void {
    this.evenementsSignal.update(liste => [...liste, evenement]);
  }

  reserverPlaces(id: number, nb: number): void {
    this.evenementsSignal.update(liste =>
      liste.map(evenement => evenement.id === id
        ? { ...evenement, placesReservees: evenement.placesReservees + nb }
        : evenement));
  }

  libererPlaces(id: number, nb: number): void {
    this.evenementsSignal.update(liste =>
      liste.map(evenement => evenement.id === id
        ? { ...evenement, placesReservees: Math.max(0, evenement.placesReservees - nb) }
        : evenement));
  }
}
