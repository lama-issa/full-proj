import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../models/product';
// استيراد الموديولات الضرورية للعمل داخل الـ Template
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-product-item',
  standalone: true, // إضافة هذه الخاصية
  imports: [CommonModule, FormsModule, RouterModule], // إضافة الموديولات لحل الأخطاء
  templateUrl: './product-item.component.html',
  styleUrls: ['./product-item.component.css']
})
export class ProductItemComponent {
  @Input() product!: Product;
  @Output() added = new EventEmitter<{ product: Product; amount: number }>();
  
  selectedAmount: number = 1;
  isAdded: boolean = false; 

  onSubmit(): void {
    this.added.emit({
      product: this.product,
      amount: Number(this.selectedAmount)
    });

    this.isAdded = true;
    setTimeout(() => this.isAdded = false, 3000); 
  }
}