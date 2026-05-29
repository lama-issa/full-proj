import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
// 1. استيراد الموديولات الضرورية
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-confirmation',
  // 2. تفعيل الـ Standalone وإضافة الموديولات
  standalone: true,
  imports: [CommonModule, RouterModule], 
  template: `
    <div class="success-container">
      <h1>Success! 🎉</h1>
      <p>Thank you, <strong>{{ name }}</strong>!</p>
      <p>Your <strong>{{ total | currency }}</strong> order is confirmed!</p>
      <p>Please allow 1-3 business day(s) for shipping.</p>
      <button routerLink="/" class="back-btn">Back to product list</button>
    </div>
  `,
  styles: [`
    .success-container { text-align: center; margin-top: 100px; font-family: sans-serif; }
    h1 { color: #28a745; font-size: 3rem; }
    .back-btn { background: #007bff; color: white; border: none; padding: 10px 20px; cursor: pointer; border-radius: 5px; margin-top: 20px; }
  `]
})
export class ConfirmationComponent implements OnInit {
  name: string = '';
  total: number = 0; // يفضل تحويلها لرقم لكي تعمل الـ currency pipe بشكل دقيق

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.name = this.route.snapshot.queryParamMap.get('name') || '';
    const totalStr = this.route.snapshot.queryParamMap.get('total') || '0';
    this.total = parseFloat(totalStr);
  }
}