import { Injectable } from '@angular/core';
import { Product } from './models/product';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: Product[] = [];

  // الحصول على جميع المنتجات في السلة
  getCartItems(): Product[] {
    return this.cartItems;
  }

  // إضافة منتج للسلة
// داخل cart.service.ts
addToCart(product: Product, amount: number): void {
  // نضيف الكمية للمنتج قبل حفظه
  product.amount = amount; 

  const existingItem = this.cartItems.find(item => item.id === product.id);
  if (existingItem) {
    existingItem.amount = (existingItem.amount || 0) + amount;
  } else {
    this.cartItems.push(product);
  }
}

  // تحديث قائمة السلة بالكامل (مهمة للحذف)
  setCartItems(items: Product[]): void {
    this.cartItems = items;
  }

  // مسح السلة بالكامل
  clearCart(): void {
    this.cartItems = [];
  }
}