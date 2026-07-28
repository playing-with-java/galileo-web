import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Role, UserRequest } from '@core/models/api.models';
import { passwordValidator } from '@shared/validators/form.validators';
import { UsersService } from './users.service';

@Component({
  selector: 'app-user-form-page',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <section class="mx-auto max-w-2xl px-6 py-8">
      <header class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p class="text-sm font-medium text-brand-600">Accesos</p>
          <h1 class="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            {{ id ? 'Editar usuario' : 'Nuevo usuario' }}
          </h1>
        </div>
        <a
          routerLink="/users"
          class="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          Cancelar
        </a>
      </header>

      <form
        class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        [formGroup]="form"
        (ngSubmit)="save()"
      >
        @if (error()) {
          <div
            class="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {{ error() }}
          </div>
        }

        <div class="grid gap-5 sm:grid-cols-2">
          <label class="block sm:col-span-1">
            <span class="mb-1.5 block text-sm font-medium text-slate-700">Nombre</span>
            <input
              formControlName="name"
              class="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none"
            />
            @if (form.controls.name.touched && form.controls.name.invalid) {
              <span class="mt-1 block text-xs text-red-600">El nombre es obligatorio.</span>
            }
          </label>

          <label class="block sm:col-span-1">
            <span class="mb-1.5 block text-sm font-medium text-slate-700">Correo electronico</span>
            <input
              type="email"
              formControlName="email"
              class="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none"
            />
            @if (form.controls.email.touched && form.controls.email.invalid) {
              <span class="mt-1 block text-xs text-red-600">Ingresa un correo valido.</span>
            }
          </label>

          <label class="block sm:col-span-1">
            <span class="mb-1.5 block text-sm font-medium text-slate-700">Rol</span>
            <select
              formControlName="rol"
              class="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none"
            >
              <option value="USER">USER</option>
              <option value="ADMIN">ADMIN</option>
            </select>
          </label>

          <label class="block sm:col-span-1">
            <span class="mb-1.5 block text-sm font-medium text-slate-700">
              Contrasena {{ id ? '(opcional)' : '' }}
            </span>
            <input
              type="password"
              formControlName="password"
              class="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none"
            />
            @if (form.controls.password.touched && form.controls.password.invalid) {
              <span class="mt-1 block text-xs text-red-600">Usa al menos 6 caracteres.</span>
            }
          </label>
        </div>

        <div class="mt-8 flex justify-end border-t border-slate-200 pt-6">
          <button
            type="submit"
            class="inline-flex items-center justify-center rounded-lg bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
            [disabled]="form.invalid || loading()"
          >
            {{ loading() ? 'Guardando...' : 'Guardar usuario' }}
          </button>
        </div>
      </form>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserFormPage {
  private readonly service = inject(UsersService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly id = Number(this.route.snapshot.paramMap.get('id')) || null;
  readonly form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    rol: new FormControl<Role>('USER', { nonNullable: true }),
    password: new FormControl('', {
      nonNullable: true,
      validators: this.id ? [passwordValidator] : [Validators.required, passwordValidator],
    }),
  });

  constructor() {
    if (this.id)
      this.service.get(this.id).subscribe({
        next: (user) => this.form.patchValue({ name: user.name, email: user.email, rol: user.rol }),
        error: (error: Error) => this.error.set(error.message),
      });
  }

  save(): void {
    if (this.form.invalid) return;
    this.loading.set(true);
    const value = this.form.getRawValue();
    const payload: UserRequest = {
      name: value.name,
      email: value.email,
      rol: value.rol,
      ...(value.password ? { password: value.password } : {}),
    };
    const request = this.id ? this.service.update(this.id, payload) : this.service.create(payload);
    request.subscribe({
      next: () => void this.router.navigateByUrl('/users'),
      error: (error: Error) => {
        this.error.set(error.message);
        this.loading.set(false);
      },
    });
  }
}
