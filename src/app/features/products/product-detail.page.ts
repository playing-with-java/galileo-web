import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '@core/models/api.models';
import { ProductsService } from './products.service';

@Component({
  selector: 'app-product-detail-page',
  imports: [DecimalPipe, RouterLink],
  template: `<section class="page">
    <header class="page-header">
      <div>
        <p class="muted">Catalogo</p>
        <h1>Detalle del producto</h1>
      </div>
      <a class="btn secondary" routerLink="/products">Volver</a>
    </header>
    @if (error()) {
      <p class="alert">{{ error() }}</p>
    } @else if (!product()) {
      <p class="empty">Cargando producto...</p>
    } @else {
      <article class="card">
        <h2>{{ product()!.name }}</h2>
        <p>{{ product()!.description }}</p>
        <p><strong>Precio:</strong> {{ product()!.price | number }}</p>
        <a class="btn" [routerLink]="['/products', product()!.id, 'edit']">Editar</a>
      </article>
    }
  </section>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductDetailPage {
  private readonly service = inject(ProductsService);
  private readonly id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));
  readonly product = signal<Product | null>(null);
  readonly error = signal('');
  constructor() {
    this.service.get(this.id).subscribe({
      next: (product) => this.product.set(product),
      error: (error: Error) => this.error.set(error.message),
    });
  }
}
