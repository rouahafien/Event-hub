import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Evenements } from '../../services/evenements';
import { Evenement } from '../../modeles/evenement';
import { FiltreEvenements } from '../../pipes/filtre-evenements';
import { TriEvenements } from '../../pipes/tri-evenements';

@Component({
  selector: 'app-liste',
  imports: [FormsModule, CarteEvenement, FiltreEvenements, TriEvenements],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {
  readonly evenements = inject(Evenements);
  recherche = '';
  categorie = 'toutes';
  tri: 'date-asc' | 'date-desc' | 'places' = 'date-asc';
  readonly favoris = signal<Evenement[]>([]);

  ajouterFavori(evenement: Evenement): void {
    if (!this.favoris().some((favori) => favori.id === evenement.id)) {
      this.favoris.update((favoris) => [...favoris, evenement]);
    }
  }
}
