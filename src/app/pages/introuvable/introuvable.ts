import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  template: `<section class="page"><h1>404 – Page introuvable</h1><a routerLink="/evenements">Retour aux événements</a></section>`,
  styles: `.page{max-width:1180px;margin:0 auto;padding:64px 24px;text-align:center}.page a{color:#4f5ee8;font-weight:800}`,
})
export class Introuvable {}
