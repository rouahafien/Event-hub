import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({ name: 'triEvenements', pure: true })
export class TriEvenements implements PipeTransform {
  transform(evenements: Evenement[], mode: 'date-asc' | 'date-desc' | 'places'): Evenement[] {
    return [...evenements].sort((a, b) => {
      if (mode === 'places') {
        return (b.capacite - b.placesReservees) - (a.capacite - a.placesReservees);
      }
      const difference = a.date.getTime() - b.date.getTime();
      return mode === 'date-desc' ? -difference : difference;
    });
  }
}
