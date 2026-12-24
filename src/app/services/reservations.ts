import { computed, effect, Injectable, inject, signal } from '@angular/core';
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

  constructor() {
    try {
      const sauvegarde = localStorage.getItem('eventhub_reservations');
      if (sauvegarde) this.reservationsSignal.set(JSON.parse(sauvegarde));
    } catch {
      this.reservationsSignal.set([]);
    }

    effect(() => {
      this.session.utilisateur();
      try {
        localStorage.setItem('eventhub_reservations', JSON.stringify(this.reservationsSignal()));
      } catch {
        // Réservation toujours active en mémoire si localStorage est bloqué.
      }
    });
  }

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
