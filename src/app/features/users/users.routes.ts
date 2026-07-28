import { Routes } from '@angular/router';
export const USERS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./users-list.page').then((module) => module.UsersListPage),
  },
  {
    path: 'new',
    loadComponent: () => import('./user-form.page').then((module) => module.UserFormPage),
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./user-form.page').then((module) => module.UserFormPage),
  },
  {
    path: ':id',
    loadComponent: () => import('./user-detail.page').then((module) => module.UserDetailPage),
  },
];
