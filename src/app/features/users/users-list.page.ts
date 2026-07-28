import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { User } from '@core/models/api.models';
import { UsersService } from './users.service';

@Component({
  selector: 'app-users-list-page',
  imports: [RouterLink],
  template: `<section class="page">
    <header class="page-header">
      <div>
        <p class="muted">Accesos</p>
        <h1>Usuarios</h1>
      </div>
      <a class="btn" routerLink="new">Nuevo usuario</a>
    </header>
    <div class="card">
      <div class="toolbar">
        <input
          #searchInput
          placeholder="Buscar por nombre o correo"
          (keyup.enter)="search(searchInput.value)"
        /><span class="muted">{{ total() }} registros</span>
      </div>
      @if (error()) {
        <p class="alert">{{ error() }}</p>
      }
      @if (loading()) {
        <p class="empty">Cargando usuarios...</p>
      } @else if (items().length === 0) {
        <p class="empty">No hay usuarios para mostrar.</p>
      } @else {
        <table>
          <thead>
            <tr>
              <th>Usuario</th>
              <th>Correo</th>
              <th>Rol</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            @for (user of items(); track user.id) {
              <tr>
                <td>
                  <strong>{{ user.name }}</strong>
                </td>
                <td>{{ user.email }}</td>
                <td>{{ user.rol }}</td>
                <td class="table-actions">
                  <a class="text-button" [routerLink]="[user.id]">Ver</a
                  ><a class="text-button" [routerLink]="[user.id, 'edit']">Editar</a
                  ><button class="text-button danger" (click)="remove(user)">Eliminar</button>
                </td>
              </tr>
            }
          </tbody>
        </table>
        <div class="pagination">
          <button (click)="load(page() - 1)" [disabled]="page() === 0">Anterior</button
          ><span>Pagina {{ page() + 1 }} de {{ pages() }}</span
          ><button (click)="load(page() + 1)" [disabled]="page() + 1 >= pages()">Siguiente</button>
        </div>
      }
    </div>
  </section>`,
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
