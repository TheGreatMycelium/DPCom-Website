import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';

@Component({
  imports: [RouterOutlet, Header, Footer],
  selector: 'app-root',
  template:`
    <app-header/>
    <main><router-outlet /></main>
    <app-footer/>
  `,
})
export class App {
  protected readonly title = signal('DpCom');
}
