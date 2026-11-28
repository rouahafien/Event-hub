import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({ name: 'filtreEvenements', pure: true })
export class FiltreEvenements implements PipeTransform {
  transform(evenements: Evenement[], recherche = '', categorie = 'toutes'): Evenement[] {
    const terme = recherche.trim().toLocaleLowerCase();
    return evenements.filter((evenement) =>
      (!terme ||
        evenement.titre.toLocaleLowerCase().includes(terme) ||
        evenement.club.toLocaleLowerCase().includes(terme)) &&
      (categorie === 'toutes' || evenement.categorie === categorie),
    );
  }
}
