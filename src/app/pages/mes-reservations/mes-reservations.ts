import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Reservations } from '../../services/reservations';
import { Evenements } from '../../services/evenements';

@Component({
  selector: 'app-mes-reservations',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './mes-reservations.html',
  styleUrl: './mes-reservations.css'
})
export class MesReservations {
  reservations = inject(Reservations);
  evenements = inject(Evenements);

  evenementTitre(id: number): string {
    return this.evenements.parId(id)?.titre ?? 'Événement supprimé';
  }

  evenementDate(id: number): Date | null {
    return this.evenements.parId(id)?.date ?? null;
  }
}
