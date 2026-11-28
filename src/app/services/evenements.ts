import { Injectable, signal } from '@angular/core';
import { EVENEMENTS_INITIAUX } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

@Injectable({ providedIn: 'root' })
export class Evenements {
  private readonly _evenements = signal<Evenement[]>(EVENEMENTS_INITIAUX.map((e) => ({ ...e })));
  readonly evenements = this._evenements.asReadonly();

  obtenir(id: number): Evenement | undefined {
    return this._evenements().find((evenement) => evenement.id === id);
  }

  mettreAJourPlaces(id: number, placesReservees: number): void {
    this._evenements.update((evenements) =>
      evenements.map((evenement) =>
        evenement.id === id ? { ...evenement, placesReservees } : evenement,
      ),
    );
  }
}
