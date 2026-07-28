import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '@core/auth/auth.service';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule],
  template: `<main class="login">
    <form class="card" [formGroup]="form" (ngSubmit)="submit()">
      <p class="eyebrow">GALILEO ADMIN</p>
      <h1>Bienvenido</h1>
      <p class="muted">Ingresa para administrar el catalogo y los usuarios.</p>
      @if (error()) {
        <p class="alert">{{ error() }}</p>
      }
      <label
        >Correo electronico<input
          type="email"
          formControlName="email"
          autocomplete="email" /></label
      ><label
        >Contrasena<input
          type="password"
          formControlName="password"
          autocomplete="current-password" /></label
      ><button class="btn" [disabled]="form.invalid || loading()">
        {{ loading() ? 'Ingresando...' : 'Ingresar' }}</button
      ><small>Mocks: usa cualquier correo y una contrasena.</small>
    </form>
  </main>`,
  styles: `
    .login {
      display: grid;
      min-height: 100dvh;
      place-items: center;
      padding: 20px;
      background: linear-gradient(135deg, #d6ebe8, #f3f7f8);
    }
    form {
      width: min(420px, 100%);
      display: grid;
      gap: 18px;
    }
    .eyebrow {
      color: var(--brand);
      font-weight: 700;
      letter-spacing: 1px;
      margin: 0;
    }
    h1 {
      margin: 0;
      font-size: 32px;
    }
    small {
      color: var(--muted);
    }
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
