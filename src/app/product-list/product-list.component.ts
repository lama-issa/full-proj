import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../models/product';
import { CartService } from '../cart.service';

import { CommonModule } from '@angular/common';
import { ProductItemComponent } from '../product-item/product-item.component';

@Component({
  standalone: true,
  imports: [CommonModule, ProductItemComponent], 
  templateUrl: './product-list.component.html'
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];

  constructor(private http: HttpClient, private cartService: CartService) {}

  ngOnInit(): void {
    // جلب البيانات من المجلد المحلي assets
    this.http.get<Product[]>('../../assets/data.json').subscribe({
      next: (data) => {
        console.log('تم جلب البيانات بنجاح:', data); // تمت الإضافة هنا
        this.products = data;
      },
      error: (err) => {
        console.error('Error loading product data:', err);
      }
    });
  }

  onAddToCart(event: { product: Product; amount: number }): void {
    this.cartService.addToCart(event.product, event.amount);
  }
}