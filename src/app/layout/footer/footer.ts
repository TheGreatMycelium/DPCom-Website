import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../data/site';
import { NAV_LINKS } from '../../data/navigation';

@Component({
  imports: [RouterLink],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  template:`
    <footer class="footer">
      <div class="inner">
        <div class="brand">
          <strong>{{ site.name }}</strong>
          <p>{{ site.tagline }}</p>
        </div>

        <nav aria-label="Navigation du pied de page">
          @for (link of links; track link.path) {
            <a [routerLink]="link.path">{{ link.label }}</a>
          }
        </nav>
        <ul class="socials">
          @for (social of site.socials; track social.url){
            <li>
              <a [href]="social.url" target="_blank" rel="noopener noreferrer">{{ social.label }}</a>
            </li>
          }
        </ul>
      </div>

      <p class="legal">© {{ year }} {{ site.name }}. Tous droits réservés.</p>
    </footer>
  `,
})
export class Footer {
  site = SITE;
  links = NAV_LINKS;
  year = new Date().getFullYear();
}
