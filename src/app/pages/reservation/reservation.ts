import { Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';

@Component({
  selector: 'app-reservation',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css'
})
export class Reservation implements OnInit {
  id = input.required<string>();
  evenements = inject(Evenements);
  reservations = inject(Reservations);
  session = inject(Session);
  confirmation = signal(false);
  evenement = computed(() => this.evenements.parId(Number(this.id())));

  formulaire = new FormGroup({
    nomComplet: new FormControl('', { nonNullable: true, validators: [Validators.required, nomComplet()] }),
    telephone: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/^\d{8}$/)] }),
    nbPlaces: new FormControl(1, { nonNullable: true, validators: [Validators.required, Validators.min(1), Validators.max(4)] }),
    reglement: new FormControl(false, { nonNullable: true, validators: [Validators.requiredTrue] })
  });

  // Motif qui interdit la réservation, y compris quand l’URL est saisie à la main.
  blocage = computed(() => {
    const evenement = this.evenement();
    if (!evenement) return null;
    if (evenement.date.getTime() < Date.now()) return 'Cet événement est terminé.';
    if (this.reservations.reservationsUtilisateur().some(r => r.evenementId === evenement.id)) {
      return 'Vous êtes déjà inscrit à cet événement.';
    }
    return evenement.placesReservees >= evenement.capacite ? 'Cet événement est complet.' : null;
  });

  constructor() {
    this.formulaire.controls.nomComplet.setValue(this.session.utilisateur()?.nom ?? '');
  }

  ngOnInit(): void {
    this.placerValidateurPlaces();
  }

  soumettre(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }
    const evenement = this.evenement();
    if (!evenement || this.blocage()) return;
    const nbPlaces = this.formulaire.controls.nbPlaces.value;
    const reservation = {
      id: Date.now(),
      evenementId: evenement.id,
      email: this.session.utilisateur()?.email ?? '',
      nbPlaces,
      telephone: this.formulaire.controls.telephone.value,
      dateReservation: new Date()
    };
    this.evenements.reserverPlaces(evenement.id, nbPlaces);
    this.reservations.ajouter(reservation);
    this.confirmation.set(true);
  }

  placerValidateurPlaces(): void {
    const evenement = this.evenement();
    if (evenement) {
      this.formulaire.controls.nbPlaces.setValidators([
        Validators.required, Validators.min(1), Validators.max(4),
        placesDisponibles(evenement.capacite - evenement.placesReservees)
      ]);
      this.formulaire.controls.nbPlaces.updateValueAndValidity();
    }
  }
}
