import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { User } from '@core/models/api.models';
import { UsersService } from './users.service';

@Component({
  selector: 'app-user-detail-page',
  imports: [RouterLink],
  template: `<section class="page">
    <header class="page-header">
      <div>
        <p class="muted">Accesos</p>
        <h1>Detalle del usuario</h1>
      </div>
      <a class="btn secondary" routerLink="/users">Volver</a>
    </header>
    @if (error()) {
      <p class="alert">{{ error() }}</p>
    } @else if (!user()) {
      <p class="empty">Cargando usuario...</p>
    } @else {
      <article class="card">
        <h2>{{ user()!.name }}</h2>
        <p><strong>Correo:</strong> {{ user()!.email }}</p>
        <p><strong>Rol:</strong> {{ user()!.rol }}</p>
        <a class="btn" [routerLink]="['/users', user()!.id, 'edit']">Editar</a>
      </article>
    }
  </section>`,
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
