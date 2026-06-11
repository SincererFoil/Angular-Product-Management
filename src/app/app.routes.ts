import { Routes } from '@angular/router';
import { authGuard } from './auth/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },

  { path: 'auth/login', loadComponent: () => import('./pages/login/login').then((v) => v.Login) },
  {
    path: 'auth/register',
    loadComponent: () => import('./pages/register/register').then((v) => v.Register),
  },

  {
    path: 'products',
    loadComponent: () => import('./pages/products/products').then((v) => v.Products),
  },
  {
    path: 'products/:id',
    loadComponent: () =>
      import('./pages/product-detail/product-detail').then((v) => v.ProductDetail),
  },

  {
    path: 'categories',
    loadComponent: () => import('./pages/categories/categories').then((v) => v.Categories),
  },
  {
    path: 'categories/:id',
    loadComponent: () =>
      import('./pages/category-detail/category-detail').then((v) => v.CategoryDetail),
  },
  {
    path: 'admin/users',
    loadComponent: () => import('./pages/admin/users/users').then((v) => v.Users),
    canActivate: [authGuard],
  },

  {
    path: 'admin/products',
    loadComponent: () => import('./pages/admin/products/products').then((v) => v.Products),
    canActivate: [authGuard],
  },
  {
    path: 'admin/products/create',
    loadComponent: () =>
      import('./pages/admin/product-create/product-create').then((v) => v.ProductCreate),
    canActivate: [authGuard],
  },
  {
    path: 'admin/products/:id/edit',
    loadComponent: () =>
      import('./pages/admin/product-edit/product-edit').then((v) => v.ProductEdit),
    canActivate: [authGuard],
  },

  {
    path: 'admin/categories',
    loadComponent: () => import('./pages/admin/categories/categories').then((v) => v.Categories),
    canActivate: [authGuard],
  },
  {
    path: 'admin/categories/create',
    loadComponent: () =>
      import('./pages/admin/category-create/category-create').then((v) => v.CategoryCreate),
    canActivate: [authGuard],
  },
  {
    path: 'admin/categories/:id/edit',
    loadComponent: () =>
      import('./pages/admin/category-edit/category-edit').then((v) => v.CategoryEdit),
    canActivate: [authGuard],
  },

  { path: '**', redirectTo: 'products' },
];
