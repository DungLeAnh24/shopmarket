import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from './product.service';

/** Form thêm sản phẩm – chỉ SELLER/ADMIN vào được (roleGuard), backend kiểm tra lại bằng JWT. */
@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule],
  template: `
    <h2>Thêm sản phẩm</h2>
    <form [formGroup]="form" (ngSubmit)="submit()">
      <label>Tên <input formControlName="name" /></label>
      <label>Mô tả <textarea formControlName="description"></textarea></label>
      <label>Giá (VND) <input type="number" formControlName="price" /></label>
      <label>Tồn kho <input type="number" formControlName="stock" /></label>
      <button type="submit" [disabled]="form.invalid">Lưu</button>
      @if (error()) { <p class="err">{{ error() }}</p> }
    </form>
  `,
  styles: `
    form { display: flex; flex-direction: column; gap: 12px; max-width: 420px; }
    label { display: flex; flex-direction: column; gap: 4px; }
    .err { color: #c00; }
  `,
})
export class ProductForm {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly products = inject(ProductService);
  private readonly router = inject(Router);

  protected readonly error = signal('');
  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.maxLength(200)]],
    description: [''],
    price: [0, [Validators.required, Validators.min(0)]],
    stock: [0, [Validators.required, Validators.min(0)]],
  });

  submit(): void {
    this.products.create(this.form.getRawValue()).subscribe({
      next: () => this.router.navigate(['/products']),
      error: () => this.error.set('Không lưu được sản phẩm (có thể bạn không có quyền).'),
    });
  }
}