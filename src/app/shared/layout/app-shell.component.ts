import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '@core/auth/auth.service';

@Component({
  selector: 'app-shell',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <div class="flex min-h-dvh flex-col bg-slate-50 md:flex-row">
      <aside
        class="flex shrink-0 flex-col border-b border-slate-800/50 bg-slate-900 text-white md:w-64 md:border-r md:border-b-0"
      >
        <div class="flex items-center justify-between border-b border-slate-800 px-4 py-4 md:block md:px-6 md:py-5">
          <a
            routerLink="/products"
            class="flex items-center gap-3 text-lg font-bold tracking-wide text-white no-underline"
          >
            <span
              class="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold"
              >G</span
            >
            Galileo
          </a>
          <p class="mt-1 hidden text-xs text-slate-400 md:block">Panel de administracion</p>
        </div>

        <nav class="flex gap-1 px-3 py-3 md:flex-col md:py-4">
          <a
            routerLink="/products"
            routerLinkActive="bg-slate-800 text-white"
            class="flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white md:flex-none md:justify-start md:gap-3"
          >
            <svg class="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
              />
            </svg>
            <span class="hidden sm:inline md:inline">Productos</span>
          </a>
          <a
            routerLink="/users"
            routerLinkActive="bg-slate-800 text-white"
            class="flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white md:flex-none md:justify-start md:gap-3"
          >
            <svg class="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
            <span class="hidden sm:inline md:inline">Usuarios</span>
          </a>
          <button
            type="button"
            class="flex items-center justify-center rounded-lg border border-slate-700 px-3 py-2.5 text-sm font-medium text-slate-300 transition hover:border-slate-600 hover:bg-slate-800 hover:text-white md:hidden"
            (click)="logout()"
            aria-label="Cerrar sesion"
          >
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
          </button>
        </nav>

        <div class="hidden border-t border-slate-800 p-4 md:block">
          <button
            type="button"
            class="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-slate-600 hover:bg-slate-800 hover:text-white"
            (click)="logout()"
          >
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            Cerrar sesion
          </button>
        </div>
      </aside>

      <main class="min-w-0 flex-1 overflow-auto">
        <router-outlet />
      </main>
    </div>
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
