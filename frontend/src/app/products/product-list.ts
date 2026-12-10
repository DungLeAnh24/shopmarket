import { Component, inject } from '@angular/core';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { ProductService } from './product.service';

@Component({
  selector: 'app-product-list',
  imports: [AsyncPipe, CurrencyPipe],
  template: `
    <h2>Sản phẩm</h2>
    <ul class="grid">
      @for (p of products$ | async; track p.id) {
        <li>
          <strong>{{ p.name }}</strong>
          <span>{{ p.price | currency: 'VND' : 'symbol' : '1.0-0' }}</span>
          <small>Còn {{ p.stock }}</small>
        </li>
      } @empty {
        <li>Chưa có sản phẩm (hoặc backend chưa chạy).</li>
      }
    </ul>
  `,
  styles: `
    .grid { list-style: none; padding: 0; display: grid; gap: 12px; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); }
    li { border: 1px solid #ddd; border-radius: 6px; padding: 12px; display: flex; flex-direction: column; gap: 4px; }
  `,
})
export class ProductList {
  protected readonly products$ = inject(ProductService).list();
}