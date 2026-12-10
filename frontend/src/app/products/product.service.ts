import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  description: string | null;
  price: number;
  stock: number;
}

export type ProductInput = Omit<Product, 'id'>;

/** Gọi REST API backend (/api/products). Dev: proxy.conf.json chuyển tiếp sang :8080. */
@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);

  list(): Observable<Product[]> {
    return this.http.get<Product[]>('/api/products');
  }

  create(p: ProductInput): Observable<Product> {
    return this.http.post<Product>('/api/products', p);
  }
}