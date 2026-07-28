import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { User } from '@core/models/api.models';
import { UsersService } from './users.service';

@Component({
  selector: 'app-user-detail-page',
  imports: [RouterLink],
  template: `
    <section class="mx-auto max-w-3xl px-6 py-8">
      <header class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p class="text-sm font-medium text-brand-600">Accesos</p>
          <h1 class="mt-1 text-3xl font-bold tracking-tight text-slate-900">Detalle del usuario</h1>
        </div>
        <a
          routerLink="/users"
          class="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          Volver
        </a>
      </header>

      @if (error()) {
        <div class="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {{ error() }}
        </div>
      } @else if (!user()) {
        <div class="flex flex-col items-center justify-center py-16 text-slate-500">
          <div
            class="mb-3 h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-brand-600"
          ></div>
          Cargando usuario...
        </div>
      } @else {
        <article class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div class="flex items-center gap-4 border-b border-slate-200 bg-slate-50 px-6 py-5">
            <span
              class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xl font-bold text-brand-700"
            >
              {{ user()!.name.charAt(0).toUpperCase() }}
            </span>
            <div>
              <h2 class="text-xl font-bold text-slate-900">{{ user()!.name }}</h2>
              <p class="text-sm text-slate-500">ID #{{ user()!.id }}</p>
            </div>
          </div>
          <dl class="divide-y divide-slate-100 px-6">
            <div class="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3">
              <dt class="text-sm font-medium text-slate-500">Correo</dt>
              <dd class="text-sm text-slate-900 sm:col-span-2">{{ user()!.email }}</dd>
            </div>
            <div class="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3">
              <dt class="text-sm font-medium text-slate-500">Rol</dt>
              <dd class="sm:col-span-2">
                <span
                  class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold"
                  [class]="
                    user()!.rol === 'ADMIN'
                      ? 'bg-purple-100 text-purple-700'
                      : 'bg-blue-100 text-blue-700'
                  "
                >
                  {{ user()!.rol }}
                </span>
              </dd>
            </div>
          </dl>
          <div class="border-t border-slate-200 px-6 py-4">
            <a
              class="inline-flex items-center justify-center rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
              [routerLink]="['/users', user()!.id, 'edit']"
            >
              Editar usuario
            </a>
          </div>
        </article>
      }
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserDetailPage {
  private readonly service = inject(UsersService);
  private readonly id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));
  readonly user = signal<User | null>(null);
  readonly error = signal('');

  constructor() {
    this.service.get(this.id).subscribe({
      next: (user) => this.user.set(user),
      error: (error: Error) => this.error.set(error.message),
    });
  }
}
