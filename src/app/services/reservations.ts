import { Injectable, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private readonly _reservations = signal<Reservation[]>([]);
  readonly reservations = this._reservations.asReadonly();

  pourUtilisateur(email: string): Reservation[] {
    return this._reservations().filter((reservation) => reservation.email === email);
  }

  estInscrit(evenementId: number, email: string): boolean {
    return this._reservations().some(
      (reservation) => reservation.evenementId === evenementId && reservation.email === email,
    );
  }
}
