import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Categorie, Evenement } from '../../modeles/evenement';
import { dateFuture } from '../../validateurs/date-future';

@Component({
  selector: 'app-nouvel-evenement',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './nouvel-evenement.html',
  styleUrl: './nouvel-evenement.css'
})
export class NouvelEvenement {
  private evenements = inject(Evenements);
  private router = inject(Router);
  formulaire = new FormGroup({
    titre: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(5), Validators.maxLength(60)] }),
    description: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(20)] }),
    categorie: new FormControl<Categorie>('atelier', { nonNullable: true, validators: [Validators.required] }),
    club: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    lieu: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    date: new FormControl('', { nonNullable: true, validators: [Validators.required, dateFuture()] }),
    capacite: new FormControl(5, { nonNullable: true, validators: [Validators.required, Validators.min(5), Validators.pattern(/^\d+$/)] }),
    gratuit: new FormControl(false, { nonNullable: true })
  });

  soumettre(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }
    const valeur = this.formulaire.getRawValue();
    const liste = this.evenements.evenements();
    const nouvelId = liste.length ? Math.max(...liste.map(evenement => evenement.id)) + 1 : 1;
    const evenement: Evenement = {
      id: nouvelId,
      titre: valeur.titre,
      description: valeur.description,
      categorie: valeur.categorie,
      club: valeur.club,
      lieu: valeur.lieu,
      date: new Date(valeur.date),
      capacite: valeur.capacite,
      placesReservees: 0,
      gratuit: valeur.gratuit
    };
    this.evenements.ajouter(evenement);
    this.router.navigate(['/evenements', nouvelId]);
  }
}
