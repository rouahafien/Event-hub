import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Evenements } from '../../services/evenements';
import { FiltreEvenementsPipe } from '../../pipes/filtre-evenements';
import { TriEvenementsPipe } from '../../pipes/tri-evenements';
import { Session } from '../../services/session';
import { Categorie } from '../../modeles/evenement';

@Component({
  selector: 'app-liste',
  standalone: true,
  imports: [FormsModule, CarteEvenement, FiltreEvenementsPipe, TriEvenementsPipe],
  templateUrl: './liste.html',
  styleUrl: './liste.css'
})
export class Liste {
  evenements = inject(Evenements).evenements;
  recherche = '';
  categorie: Categorie | 'toutes' = 'toutes';
  tri: 'dateAsc' | 'dateDesc' | 'places' = 'dateAsc';
  session = inject(Session);
  favoris = signal<number[]>([]);

  ajouterFavori(id: number): void {
    this.favoris.update(liste => liste.includes(id) ? liste : [...liste, id]);
  }
}
