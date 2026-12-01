import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-contact',
  template:`
    <section>
      <div class="contact">
        <h1>Prise de contact</h1>
        <p>
          Liste des méthodes pour entrer en contact avec DPcom.<br>
          Potentiellement ajouter des critères ou une adresse mail
          dédiée avec réponse automatique et redirection etc
          pour éviter les spams inutiles.
        </p>
      </div>
    </section>
  `,
  styleUrl: './contact.scss',
})
export class Contact {}
