import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { positiveNumberValidator } from '@shared/validators/form.validators';
import { ProductsService } from './products.service';

@Component({
  selector: 'app-product-form-page',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <section class="mx-auto max-w-2xl px-6 py-8">
      <header class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p class="text-sm font-medium text-brand-600">Catalogo</p>
          <h1 class="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            {{ id ? 'Editar producto' : 'Nuevo producto' }}
          </h1>
        </div>
        <a
          routerLink="/products"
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
            <span class="mb-1.5 block text-sm font-medium text-slate-700">Precio</span>
            <input
              type="number"
              formControlName="price"
              class="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none"
            />
            @if (form.controls.price.touched && form.controls.price.invalid) {
              <span class="mt-1 block text-xs text-red-600">Ingresa un precio mayor a cero.</span>
            }
          </label>

          <label class="block sm:col-span-2">
            <span class="mb-1.5 block text-sm font-medium text-slate-700">Descripcion</span>
            <input
              formControlName="description"
              class="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none"
            />
            @if (form.controls.description.touched && form.controls.description.invalid) {
              <span class="mt-1 block text-xs text-red-600">La descripcion es obligatoria.</span>
            }
          </label>
        </div>

        <div class="mt-8 flex justify-end border-t border-slate-200 pt-6">
          <button
            type="submit"
            class="inline-flex items-center justify-center rounded-lg bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
            [disabled]="form.invalid || loading()"
          >
            {{ loading() ? 'Guardando...' : 'Guardar producto' }}
          </button>
        </div>
      </form>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductFormPage {
  private readonly service = inject(ProductsService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly id = Number(this.route.snapshot.paramMap.get('id')) || null;
  readonly form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    description: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    price: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, positiveNumberValidator],
    }),
  });

  constructor() {
    if (this.id)
      this.service.get(this.id).subscribe({
        next: (product) =>
          this.form.setValue({
            name: product.name,
            description: product.description,
            price: product.price,
          }),
        error: (error: Error) => this.error.set(error.message),
      });
  }

  save(): void {
    if (this.form.invalid) return;
    this.loading.set(true);
    const request = this.id
      ? this.service.update(this.id, this.form.getRawValue())
      : this.service.create(this.form.getRawValue());
    request.subscribe({
      next: () => void this.router.navigateByUrl('/products'),
      error: (error: Error) => {
        this.error.set(error.message);
        this.loading.set(false);
      },
    });
  }
}
