import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div style="display: flex;">
      <nav style="width:200px; background:#f4f4f4; padding:1rem;">
        <ul>
          <li><a routerLink="/clientes">Clientes</a></li>
          <li><a routerLink="/cuentas">Cuentas</a></li>
          <li><a routerLink="/movimientos">Movimientos</a></li>
        </ul>
      </nav>
      <main style="flex:1; padding:1rem;">
        <router-outlet></router-outlet>
      </main>
    </div>
  `
})
export class AppComponent {}
