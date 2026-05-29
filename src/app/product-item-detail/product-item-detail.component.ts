import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Product } from '../models/product';
import { CartService } from '../cart.service';

// استيراد الموديولات الضرورية لنظام Standalone
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-item-detail',
  standalone: true, // تفعيل الـ Standalone
  imports: [CommonModule, FormsModule], // إضافة الأدوات الضرورية (ngIf, ngFor, ngModel)
  template: `
    <div class="product-detail-container" *ngIf="product">
      <div class="detail-info">
        <div class="add-section">
          <select [(ngModel)]="selectedAmount">
            <option *ngFor="let n of [1,2,3,4,5]" [value]="n">{{n}}</option>
          </select>
          <button (click)="addToCart()">Add to cart</button>
          
          <p *ngIf="isAdded" style="color: green; font-weight: bold; margin-top: 10px;">
            Product added to cart successfully!
          </p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .product-detail-container { display: flex; padding: 40px; gap: 40px; justify-content: center; }
    .detail-img { width: 500px; border-radius: 10px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); }
    .price { font-size: 1.5rem; font-weight: bold; color: #333; }
    .back-link { display: block; margin-top: 20px; color: #00a8e8; text-decoration: none; }
  `]
})
export class ProductItemDetailComponent implements OnInit {
  product?: Product;
  selectedAmount: number = 1;
  isAdded: boolean = false; // تعريف المتغير الذي تحتاجه للـ ngIf

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.http.get<Product[]>('assets/data.json').subscribe(res => {
      this.product = res.find(p => p.id === id);
    });
  }

  addToCart() {
    if (this.product) {
      this.cartService.addToCart(this.product, this.selectedAmount);
      
      // إظهار الرسالة وتفعيل الـ ngIf
      this.isAdded = true;
      setTimeout(() => this.isAdded = false, 3000); // إخفاء الرسالة بعد 3 ثوانٍ
    }
  }
}