import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-esser',
  styleUrl: './esser.scss',
  template:`
    <section>
      <div class="esser_resume">
        <h1>Exclusivité Esser</h1>
        <p>Résumé sur ESSER</p>
      </div>
    </section>

    <section>
      <div class="esser_materiel">
        <h1>Le materiel d'Esser</h1>
        <p>Zone d'exposition du materiel esser, spécificités, avantages etc</p>
      </div>
    </section>
  `,
})
export class Esser {}
