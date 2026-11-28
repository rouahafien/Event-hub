import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Evenement } from '../../modeles/evenement';

@Component({
  selector: 'app-carte-evenement',
  imports: [DatePipe, RouterLink],
  templateUrl: './carte-evenement.html',
  styleUrl: './carte-evenement.css',
})
export class CarteEvenement {
  readonly evenement = input.required<Evenement>();
  readonly ajouterFavori = output<Evenement>();

  estPasse(evenement: Evenement): boolean {
    return evenement.date.getTime() < Date.now();
  }

  ajouterAuxFavoris(): void {
    this.ajouterFavori.emit(this.evenement());
  }
}
