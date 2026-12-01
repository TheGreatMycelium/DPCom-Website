import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.scss',
  template:`
    <section>
      <div class="hero">
        <h1>L'expert SSI de la région PACA</h1>
        <h3>Depuis 2017</h3>
      </div>
    </section>

    <section>
      <div class="projets">
        <h2>Les grands projets en cours</h2>
        <article class="fiche">
          <div class="description">
            <h3>Centre commercial ...</h3>
            <p>Description du lieu, nature des travaux</p>
          </div>
          <div class="illustration">
            <span>image</span>
          </div>
        </article>

        <article class="fiche">
          <div class="description">
            <h3>Clinique X</h3>
            <p>Description du lieu, nature des travaux</p>
          </div>
          <div class="illustration">
            <span>image</span>
          </div>
        </article>
      </div>
    </section>

    <section>
      <div class="projets">
        <h2>Nos clients importants</h2>
        <article class="fiche">
          <div class="description">
            <h3>Hotel St Trop</h3>
            <p>Description du lieu, nature des travaux</p>
          </div>
          <div class="illustration">
            <span>image et/ou site officiel</span>
          </div>
        </article>

        <article class="fiche">
          <div class="description">
            <h3>Grand Var</h3>
            <p>Description du lieu, nature des travaux</p>
          </div>
          <div class="illustration">
            <span>image et/ou site officiel</span>
          </div>
        </article>
      </div>
    </section>
  `,
})
export class Home {}
 