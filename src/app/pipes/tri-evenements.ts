import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({ name: 'triEvenements', standalone: true })
export class TriEvenementsPipe implements PipeTransform {
  transform(evenements: Evenement[], tri: 'dateAsc' | 'dateDesc' | 'places' = 'dateAsc'): Evenement[] {
    return [...evenements].sort((a, b) => {
      if (tri === 'dateDesc') return b.date.getTime() - a.date.getTime();
      if (tri === 'places') return (b.capacite - b.placesReservees) - (a.capacite - a.placesReservees);
      return a.date.getTime() - b.date.getTime();
    });
  }
}
