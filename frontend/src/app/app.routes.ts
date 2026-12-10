import { Routes } from '@angular/router';

// Mỗi tính năng là một route lazy-load, thêm module mới = thêm một dòng ở đây.
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'products' },
  {
    path: 'products',
    loadComponent: () => import('./products/product-list').then((m) => m.ProductList),
  },
];