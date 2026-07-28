import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { User } from '@core/models/api.models';
import { UsersService } from './users.service';

@Component({
  selector: 'app-users-list-page',
  imports: [RouterLink],
  template: `
    <section class="mx-auto max-w-6xl px-6 py-8">
      <header class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p class="text-sm font-medium text-brand-600">Accesos</p>
          <h1 class="mt-1 text-3xl font-bold tracking-tight text-slate-900">Usuarios</h1>
        </div>
        <a
          routerLink="new"
          class="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          Nuevo usuario
        </a>
      </header>

      <div class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div
          class="flex flex-col gap-3 border-b border-slate-200 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div class="relative max-w-sm flex-1">
            <svg
              class="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              #searchInput
              placeholder="Buscar por nombre o correo..."
              (keyup.enter)="search(searchInput.value)"
              class="w-full rounded-lg border border-slate-300 py-2 pr-4 pl-10 text-sm transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none"
            />
          </div>
          <span class="text-sm text-slate-500">{{ total() }} registros</span>
        </div>

        @if (error()) {
          <div class="mx-6 mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {{ error() }}
          </div>
        }

        @if (loading()) {
          <div class="flex flex-col items-center justify-center py-16 text-slate-500">
            <div
              class="mb-3 h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-brand-600"
            ></div>
            Cargando usuarios...
          </div>
        } @else if (items().length === 0) {
          <div class="flex flex-col items-center justify-center py-16 text-slate-500">
            <svg class="mb-3 h-12 w-12 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
            <p class="font-medium">No hay usuarios para mostrar</p>
          </div>
        } @else {
          <div class="overflow-x-auto">
            <table class="w-full text-sm">
              <thead>
                <tr class="border-b border-slate-200 bg-slate-50">
                  <th class="px-6 py-3 text-left font-semibold text-slate-600">Usuario</th>
                  <th class="px-6 py-3 text-left font-semibold text-slate-600">Correo</th>
                  <th class="hidden px-6 py-3 text-left font-semibold text-slate-600 sm:table-cell">
                    Rol
                  </th>
                  <th class="px-6 py-3 text-right font-semibold text-slate-600">Acciones</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                @for (user of items(); track user.id) {
                  <tr class="transition hover:bg-slate-50">
                    <td class="px-6 py-4">
                      <div class="flex items-center gap-3">
                        <span
                          class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-700"
                        >
                          {{ user.name.charAt(0).toUpperCase() }}
                        </span>
                        <span class="font-medium text-slate-900">{{ user.name }}</span>
                      </div>
                    </td>
                    <td class="px-6 py-4 text-slate-600">{{ user.email }}</td>
                    <td class="hidden px-6 py-4 sm:table-cell">
                      <span
                        class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold"
                        [class]="
                          user.rol === 'ADMIN'
                            ? 'bg-purple-100 text-purple-700'
                            : 'bg-blue-100 text-blue-700'
                        "
                      >
                        {{ user.rol }}
                      </span>
                    </td>
                    <td class="px-6 py-4">
                      <div class="flex items-center justify-end gap-1">
                        <a
                          class="rounded-md px-2.5 py-1.5 text-sm font-medium text-brand-600 transition hover:bg-brand-50"
                          [routerLink]="[user.id]"
                          >Ver</a
                        >
                        <a
                          class="rounded-md px-2.5 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
                          [routerLink]="[user.id, 'edit']"
                          >Editar</a
                        >
                        <button
                          type="button"
                          class="rounded-md px-2.5 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
                          (click)="remove(user)"
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>

          <div
            class="flex items-center justify-between border-t border-slate-200 px-6 py-4 text-sm text-slate-600"
          >
            <button
              type="button"
              class="rounded-lg border border-slate-300 px-3 py-1.5 font-medium transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              (click)="load(page() - 1)"
              [disabled]="page() === 0"
            >
              Anterior
            </button>
            <span>Pagina {{ page() + 1 }} de {{ pages() }}</span>
            <button
              type="button"
              class="rounded-lg border border-slate-300 px-3 py-1.5 font-medium transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              (click)="load(page() + 1)"
              [disabled]="page() + 1 >= pages()"
            >
              Siguiente
            </button>
          </div>
        }
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersListPage {
  private readonly service = inject(UsersService);
  readonly items = signal<User[]>([]);
  readonly loading = signal(true);
  readonly error = signal('');
  readonly page = signal(0);
  readonly pages = signal(1);
  readonly total = signal(0);
  private searchTerm = '';

  constructor() {
    this.load(0);
  }

  search(value: string): void {
    this.searchTerm = value;
    this.load(0);
  }

  load(page: number): void {
    this.loading.set(true);
    this.error.set('');
    this.service.list({ page, size: 10, search: this.searchTerm }).subscribe({
      next: (result) => {
        this.items.set(result.content);
        this.page.set(result.number);
        this.pages.set(result.totalPages);
        this.total.set(result.totalElements);
        this.loading.set(false);
      },
      error: (error: Error) => {
        this.error.set(error.message);
        this.loading.set(false);
      },
    });
  }

  remove(user: User): void {
    if (window.confirm(`Eliminar ${user.name}?`)) {
      this.service.remove(user.id).subscribe({
        next: () => this.load(this.page()),
        error: (error: Error) => this.error.set(error.message),
      });
    }
  }
}
