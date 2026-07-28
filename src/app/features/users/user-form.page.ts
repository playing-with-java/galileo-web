import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Role, UserRequest } from '@core/models/api.models';
import { passwordValidator } from '@shared/validators/form.validators';
import { UsersService } from './users.service';

@Component({
  selector: 'app-user-form-page',
  imports: [ReactiveFormsModule, RouterLink],
  template: `<section class="page">
    <header class="page-header">
      <div>
        <p class="muted">Accesos</p>
        <h1>{{ id ? 'Editar usuario' : 'Nuevo usuario' }}</h1>
      </div>
      <a class="btn secondary" routerLink="/users">Cancelar</a>
    </header>
    <form class="card form-grid" [formGroup]="form" (ngSubmit)="save()">
      @if (error()) {
        <p class="alert full">{{ error() }}</p>
      }
      <label
        >Nombre<input formControlName="name" />
        @if (form.controls.name.touched && form.controls.name.invalid) {
          <span class="field-error">El nombre es obligatorio.</span>
        }</label
      ><label
        >Correo electronico<input type="email" formControlName="email" />
        @if (form.controls.email.touched && form.controls.email.invalid) {
          <span class="field-error">Ingresa un correo valido.</span>
        }</label
      ><label
        >Rol<select formControlName="rol">
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </select></label
      ><label
        >Contrasena {{ id ? '(opcional)' : '' }}<input type="password" formControlName="password" />
        @if (form.controls.password.touched && form.controls.password.invalid) {
          <span class="field-error">Usa al menos 6 caracteres.</span>
        }
      </label>
      <div class="actions full">
        <button class="btn" [disabled]="form.invalid || loading()">
          {{ loading() ? 'Guardando...' : 'Guardar usuario' }}
        </button>
      </div>
    </form>
  </section>`,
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
