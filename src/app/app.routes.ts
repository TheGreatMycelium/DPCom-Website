import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', title: 'Accueil', loadComponent: () => import('./pages/home/home').then(m => m.Home) },
    { path: 'ssi', title: 'SSI', loadComponent: () => import('./pages/ssi/ssi').then(m => m.Ssi) },
    { path: 'esser', title: 'ESSER', loadComponent: () => import('./pages/esser/esser').then(m => m.Esser) },
];
