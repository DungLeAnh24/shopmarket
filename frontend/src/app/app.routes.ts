import { Routes } from '@angular/router';
import { roleGuard } from './auth/auth.guard';

// Mỗi tính năng là một route lazy-load, thêm module mới = thêm một dòng ở đây.
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'products' },
  {
    path: 'products',
    loadComponent: () => import('./products/product-list').then((m) => m.ProductList),
  },
  {
    path: 'products/new',
    canActivate: [roleGuard('SELLER', 'ADMIN')],
    loadComponent: () => import('./products/product-form').then((m) => m.ProductForm),
  },
];