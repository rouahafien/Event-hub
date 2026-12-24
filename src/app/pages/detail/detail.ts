import { Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { EtatPlacesPipe } from '../../pipes/etat-places';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [DatePipe, RouterLink, EtatPlacesPipe],
  templateUrl: './detail.html',
  styleUrl: './detail.css'
})
export class Detail {
  id = input.required<string>();
  evenements = inject(Evenements);
  reservations = inject(Reservations);
  session = inject(Session);
  evenement = computed(() => this.evenements.parId(Number(this.id())));
  dejaInscrit = computed(() => {
    const email = this.session.utilisateur()?.email;
    const evenement = this.evenement();
    return !!email && !!evenement && this.reservations.reservations().some(r => r.email === email && r.evenementId === evenement.id);
  });
  estPasse(evenementDate: Date): boolean { return evenementDate.getTime() < Date.now(); }
}
