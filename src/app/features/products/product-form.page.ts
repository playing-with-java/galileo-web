import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { positiveNumberValidator } from '@shared/validators/form.validators';
import { ProductsService } from './products.service';

@Component({
  selector: 'app-product-form-page',
  imports: [ReactiveFormsModule, RouterLink],
  template: `<section class="page">
    <header class="page-header">
      <div>
        <p class="muted">Catalogo</p>
        <h1>{{ id ? 'Editar producto' : 'Nuevo producto' }}</h1>
      </div>
      <a class="btn secondary" routerLink="/products">Cancelar</a>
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
        >Precio<input type="number" formControlName="price" />
        @if (form.controls.price.touched && form.controls.price.invalid) {
          <span class="field-error">Ingresa un precio mayor a cero.</span>
        }</label
      ><label class="full"
        >Descripcion<input formControlName="description" />
        @if (form.controls.description.touched && form.controls.description.invalid) {
          <span class="field-error">La descripcion es obligatoria.</span>
        }
      </label>
      <div class="actions full">
        <button class="btn" [disabled]="form.invalid || loading()">
          {{ loading() ? 'Guardando...' : 'Guardar producto' }}
        </button>
      </div>
    </form>
  </section>`,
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
