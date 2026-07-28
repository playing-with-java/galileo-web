import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '@core/auth/auth.service';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule],
  template: `
    <main
      class="flex min-h-dvh items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-brand-900 px-4 py-12"
    >
      <div class="w-full max-w-md">
        <div class="mb-8 text-center">
          <div
            class="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600 text-2xl font-bold text-white shadow-lg shadow-brand-600/30"
          >
            G
          </div>
          <h1 class="text-2xl font-bold text-white">Galileo Admin</h1>
          <p class="mt-2 text-sm text-slate-400">
            Ingresa para administrar el catalogo y los usuarios.
          </p>
        </div>

        <form
          class="rounded-2xl border border-slate-700/50 bg-slate-800/50 p-8 shadow-2xl backdrop-blur-sm"
          [formGroup]="form"
          (ngSubmit)="submit()"
        >
          @if (error()) {
            <div
              class="mb-6 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
            >
              {{ error() }}
            </div>
          }

          <div class="space-y-5">
            <label class="block">
              <span class="mb-1.5 block text-sm font-medium text-slate-300"
                >Correo electronico</span
              >
              <input
                type="email"
                formControlName="email"
                autocomplete="email"
                class="w-full rounded-lg border border-slate-600 bg-slate-900/50 px-4 py-2.5 text-white placeholder-slate-500 transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none"
                placeholder="tu@correo.com"
              />
            </label>

            <label class="block">
              <span class="mb-1.5 block text-sm font-medium text-slate-300">Contrasena</span>
              <input
                type="password"
                formControlName="password"
                autocomplete="current-password"
                class="w-full rounded-lg border border-slate-600 bg-slate-900/50 px-4 py-2.5 text-white placeholder-slate-500 transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none"
                placeholder="••••••••"
              />
            </label>
          </div>

          <button
            type="submit"
            class="mt-6 w-full rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-50"
            [disabled]="form.invalid || loading()"
          >
            {{ loading() ? 'Ingresando...' : 'Ingresar' }}
          </button>

          <p class="mt-4 text-center text-xs text-slate-500">
            Modo mock: usa cualquier correo y contrasena.
          </p>
        </form>
      </div>
    </main>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly form = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  submit(): void {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.error.set('');
    this.auth.login(this.form.getRawValue()).subscribe({
      next: () => void this.router.navigateByUrl('/products'),
      error: (error: Error) => {
        this.error.set(error.message);
        this.loading.set(false);
      },
    });
  }
}
