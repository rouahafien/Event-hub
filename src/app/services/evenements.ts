import { Injectable, signal } from '@angular/core';
import { EVENEMENTS_INITIAUX } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

@Injectable({ providedIn: 'root' })
export class Evenements {
  private evenementsSignal = signal<Evenement[]>(EVENEMENTS_INITIAUX);
  readonly evenements = this.evenementsSignal.asReadonly();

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
