import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-header',
  template:`
    <header class="header">
      <a routerLink="/" class="logo">DPCom</a>
      <nav>
        @for (link of links; track link.path) {
          <a [routerLink]="link.path" routerLinkActive="active"
             [routerLinkActiveOptions]="{ exact: link.path === '/' }">{{ link.label }}</a>
        }
      </nav>
    </header>
  `,
  styleUrl: './header.scss',
})
export class Header {
  links = [
    { path: '/', label: 'Accueil' },
    { path: '/ssi', label: 'SSI' },
    { path: '/esser', label: 'ESSER' },
  ]
}
