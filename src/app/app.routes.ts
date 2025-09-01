import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'clientes', loadComponent: () => import('./components/clients/clients.component').then(m => m.ClientsComponent) },
  { path: 'cuentas', loadComponent: () => import('./components/accounts/accounts.component').then(m => m.AccountsComponent) },
  { path: 'movimientos', loadComponent: () => import('./components/movements/movements.component').then(m => m.MovementsComponent) },
  { path: '', redirectTo: 'clientes', pathMatch: 'full' }
];
