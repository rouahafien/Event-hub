import { Component, input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';

@Component({
  selector: 'app-detail',
  imports: [RouterLink],
  template: `
    @if (evenement()) {
      <section class="page">
        <p class="eyebrow">{{ evenement()!.categorie }}</p>
        <h1>{{ evenement()!.titre }}</h1>
        <p>{{ evenement()!.description }}</p>
        <a [routerLink]="['/evenements', evenement()!.id, 'reserver']">Réserver</a>
      </section>
    } @else {
      <section class="page">
        <h1>Événement introuvable</h1>
        <a routerLink="/evenements">Retour à la liste</a>
      </section>
    }
  `,
  styles: `.page{max-width:1180px;margin:0 auto;padding:40px 24px}.eyebrow{color:#6470df;font-weight:800}.page a{display:inline-block;margin-top:16px;color:#4f5ee8;font-weight:800}`,
})
export class Detail {
  readonly id = input<number>();
  private readonly evenements = inject(Evenements);

  evenement = () => {
    const id = Number(this.id());
    return this.evenements.obtenir(id);
  };
}
