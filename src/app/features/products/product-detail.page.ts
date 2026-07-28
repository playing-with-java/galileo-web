import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '@core/models/api.models';
import { ProductsService } from './products.service';

@Component({
  selector: 'app-product-detail-page',
  imports: [DecimalPipe, RouterLink],
  template: `
    <section class="mx-auto max-w-3xl px-6 py-8">
      <header class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p class="text-sm font-medium text-brand-600">Catalogo</p>
          <h1 class="mt-1 text-3xl font-bold tracking-tight text-slate-900">Detalle del producto</h1>
        </div>
        <a
          routerLink="/products"
          class="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          Volver
        </a>
      </header>

      @if (error()) {
        <div class="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {{ error() }}
        </div>
      } @else if (!product()) {
        <div class="flex flex-col items-center justify-center py-16 text-slate-500">
          <div
            class="mb-3 h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-brand-600"
          ></div>
          Cargando producto...
        </div>
      } @else {
        <article class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div class="border-b border-slate-200 bg-slate-50 px-6 py-5">
            <h2 class="text-xl font-bold text-slate-900">{{ product()!.name }}</h2>
            <p class="mt-1 text-sm text-slate-500">ID #{{ product()!.id }}</p>
          </div>
          <dl class="divide-y divide-slate-100 px-6">
            <div class="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3">
              <dt class="text-sm font-medium text-slate-500">Descripcion</dt>
              <dd class="text-sm text-slate-900 sm:col-span-2">{{ product()!.description }}</dd>
            </div>
            <div class="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3">
              <dt class="text-sm font-medium text-slate-500">Precio</dt>
              <dd class="text-lg font-semibold text-brand-700 sm:col-span-2">
                {{ product()!.price | number }}
              </dd>
            </div>
          </dl>
          <div class="border-t border-slate-200 px-6 py-4">
            <a
              class="inline-flex items-center justify-center rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
              [routerLink]="['/products', product()!.id, 'edit']"
            >
              Editar producto
            </a>
          </div>
        </article>
      }
    </section>
  `,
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
