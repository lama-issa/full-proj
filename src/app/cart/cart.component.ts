import { Component, OnInit } from '@angular/core';
import { CartService } from '../cart.service';
import { Product } from '../models/product';
import { Router } from '@angular/router';


import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';   

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './cart.component.html'
})

export class CartComponent implements OnInit {
  items: Product[] = [];
  fullName: string = '';
  address: string = '';
  creditCard: string = '';

  constructor(private cartService: CartService, private router: Router) {}

  ngOnInit(): void {
    this.items = this.cartService.getCartItems();
  }

  get total(): number {
    return this.items.reduce((acc, item) => acc + (item.price * (item.amount || 0)), 0);
  }

  // تحديث الكمية (إذا أصبحت 0 يتم الحذف تلقائياً)
  updateAmount(item: Product, newAmount: number) {
    if (newAmount <= 0) {
      this.removeItem(item.id);
    }
  }

  // الدالة الجديدة المخصصة للحذف (لتحسين تجربة المستخدم)
  removeItem(productId: number) {
    this.items = this.items.filter(i => i.id !== productId);
    this.cartService.setCartItems(this.items); // تحديث الخدمة
    alert("Item removed from cart");
  }

  onSubmit() {
    this.router.navigate(['/success', { name: this.fullName, total: this.total.toFixed(2) }]);
    this.cartService.clearCart();
  }
}