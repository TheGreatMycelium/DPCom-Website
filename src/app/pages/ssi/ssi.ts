import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-ssi',
  template:`
  <section>
    <div class="ssi_resume">
      <h1>Les systèmes de sécurités incendie</h1>
      <p>
        Globalement, les SSI englobe toutes les stratégies de protection 
        misent en place pour garantir la sécurité et l'évacuation des personnes 
        présentes dans un batiment victime d'un incendie.
        Elles peuvent être divisé en 2 parties :
      </p>
      <ul>
        <li>La détection</li>
        <li>La mise en sécurité</li>
      </ul>
    </div>
  </section>
  `,
  styleUrl: './ssi.scss',
})
export class Ssi {}
