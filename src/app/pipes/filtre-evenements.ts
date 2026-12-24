import { Pipe, PipeTransform } from '@angular/core';
import { Evenement, Categorie } from '../modeles/evenement';

@Pipe({ name: 'filtreEvenements', standalone: true })
export class FiltreEvenementsPipe implements PipeTransform {
  transform(evenements: Evenement[], recherche: string = '', categorie: Categorie | 'toutes' = 'toutes'): Evenement[] {
    const texte = recherche.trim().toLocaleLowerCase();
    return evenements.filter(evenement =>
      (categorie === 'toutes' || evenement.categorie === categorie) &&
      (!texte || evenement.titre.toLocaleLowerCase().includes(texte) || evenement.club.toLocaleLowerCase().includes(texte)));
  }
}
