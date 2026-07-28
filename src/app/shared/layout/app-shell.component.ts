import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '@core/auth/auth.service';

@Component({
  selector: 'app-shell',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `<div class="shell">
    <aside>
      <a class="brand" routerLink="/products">GALILEO</a>
      <nav>
        <a routerLink="/products" routerLinkActive="active">Productos</a
        ><a routerLink="/users" routerLinkActive="active">Usuarios</a>
      </nav>
      <button class="logout" (click)="logout()">Cerrar sesion</button>
    </aside>
    <main><router-outlet /></main>
  </div>`,
  styles: `
    :host {
      display: block;
      min-height: 100dvh;
    }
    .shell {
      display: grid;
      grid-template-columns: 230px 1fr;
      min-height: 100dvh;
    }
    aside {
      display: flex;
      flex-direction: column;
      padding: 28px 18px;
      background: #17324d;
      color: #fff;
    }
    .brand {
      margin: 0 10px 34px;
      font-weight: 700;
      letter-spacing: 2px;
      text-decoration: none;
    }
    nav {
      display: grid;
      gap: 6px;
    }
    nav a {
      padding: 10px;
      border-radius: 4px;
      text-decoration: none;
    }
    nav a.active,
    nav a:hover {
      background: #2b526f;
    }
    .logout {
      margin-top: auto;
      padding: 9px;
      border: 1px solid #7891a6;
      background: transparent;
      color: #fff;
      border-radius: 4px;
    }
    @media (max-width: 700px) {
      .shell {
        grid-template-columns: 1fr;
        grid-template-rows: auto 1fr;
      }
      aside {
        padding: 12px 16px;
        display: grid;
        grid-template-columns: auto 1fr auto;
        align-items: center;
      }
      .brand {
        margin: 0;
      }
      nav {
        display: flex;
        justify-content: center;
      }
      nav a {
        padding: 6px 9px;
      }
      .logout {
        margin: 0;
      }
      main {
        min-width: 0;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppShellComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  logout(): void {
    this.auth.logout();
    void this.router.navigateByUrl('/login');
  }
}
