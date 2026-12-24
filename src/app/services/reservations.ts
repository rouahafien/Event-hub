import { computed, Injectable, inject, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';
import { Session } from './session';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private reservationsSignal = signal<Reservation[]>([]);
  readonly reservations = this.reservationsSignal.asReadonly();
  private session = inject(Session);
  private evenements = inject(Evenements);

  readonly reservationsUtilisateur = computed(() => {
    const email = this.session.utilisateur()?.email;
    return email
      ? this.reservationsSignal().filter(reservation => reservation.email === email)
      : [];
  });
  readonly nombreReservations = computed(() => this.reservationsUtilisateur().length);

  ajouter(reservation: Reservation): void {
    this.reservationsSignal.update(liste => [...liste, reservation]);
  }

  annuler(id: number): void {
    const reservation = this.reservationsSignal().find(item => item.id === id);
    if (!reservation) return;
    this.reservationsSignal.update(liste => liste.filter(item => item.id !== id));
    this.evenements.libererPlaces(reservation.evenementId, reservation.nbPlaces);
  }
}
