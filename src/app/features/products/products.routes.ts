import { Routes } from '@angular/router';
export const PRODUCTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./products-list.page').then((module) => module.ProductsListPage),
  },
  {
    path: 'new',
    loadComponent: () => import('./product-form.page').then((module) => module.ProductFormPage),
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./product-form.page').then((module) => module.ProductFormPage),
  },
  {
    path: ':id',
    loadComponent: () => import('./product-detail.page').then((module) => module.ProductDetailPage),
  },
];
