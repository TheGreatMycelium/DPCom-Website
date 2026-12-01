import { Component } from '@angular/core';
import { secureHeapUsed } from 'crypto';

@Component({
  imports: [],
  selector: 'app-partners',
  template:`<section>
    <div class="clients">
        <h1>Clients habitués, grands groupes</h1>
        <p>Les clients récurrents, potentiellement des personnalités, structures insolites etc</p>
      </div>
    </section>

    <section>
      <div class="sous-traitants">
        <h1>Collaborateurs et sous traitants</h1>
        <p>La diversité des équipes autour de DPcom</p>
      </div>
    </section>
    
    <section>
      <div class="IA">
        <h1>Collaboration agent IA</h1>
        <p>Explication du projet</p>
      </div>
    </section>
    `,
  styleUrl: './partners.scss',
})
export class Partners {}
