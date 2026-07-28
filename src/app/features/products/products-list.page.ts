import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '@core/models/api.models';
import { ProductsService } from './products.service';

@Component({
  selector: 'app-products-list-page',
  imports: [DecimalPipe, RouterLink],
  template: `<section class="page">
    <header class="page-header">
      <div>
        <p class="muted">Catalogo</p>
        <h1>Productos</h1>
      </div>
      <a class="btn" routerLink="new">Nuevo producto</a>
    </header>
    <div class="card">
      <div class="toolbar">
        <input
          #searchInput
          placeholder="Buscar por nombre o descripcion"
          (keyup.enter)="search(searchInput.value)"
        /><span class="muted">{{ total() }} registros</span>
      </div>
      @if (error()) {
        <p class="alert">{{ error() }}</p>
      }
      @if (loading()) {
        <p class="empty">Cargando productos...</p>
      } @else if (items().length === 0) {
        <p class="empty">No hay productos para mostrar.</p>
      } @else {
        <table>
          <thead>
            <tr>
              <th>Producto</th>
              <th>Descripcion</th>
              <th>Precio</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            @for (product of items(); track product.id) {
              <tr>
                <td>
                  <strong>{{ product.name }}</strong>
                </td>
                <td>{{ product.description }}</td>
                <td>{{ product.price | number }}</td>
                <td class="table-actions">
                  <a class="text-button" [routerLink]="[product.id]">Ver</a
                  ><a class="text-button" [routerLink]="[product.id, 'edit']">Editar</a
                  ><button class="text-button danger" (click)="remove(product)">Eliminar</button>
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
export class ProductsListPage {
  private readonly service = inject(ProductsService);
  readonly items = signal<Product[]>([]);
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
  remove(product: Product): void {
    if (window.confirm(`Eliminar ${product.name}?`)) {
      this.service.remove(product.id).subscribe({
        next: () => this.load(this.page()),
        error: (error: Error) => this.error.set(error.message),
      });
    }
  }
}
