import { Component, inject, input } from '@angular/core';
import { CartItem } from '../../../shared/models/cart';
import { MatIconModule } from '@angular/material/icon';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-cart-item',
  imports: [MatIconModule, CurrencyPipe, RouterLink, MatButtonModule],
  templateUrl: './cart-item.component.html',
  styleUrl: './cart-item.component.css',
})
export class CartItemComponent {
  item = input.required<CartItem>();
  private cartService = inject(CartService);
  incrementQuantity() {
    this.cartService.addItemToCart(this.item(), 1);
  }
  decrementQuantity() {
    this.cartService.removeItemFromCart(this.item().productId, 1);
  }
  removeItemFromCart() {
    this.cartService.removeItemFromCart(this.item().productId, this.item().quantity);
  }
}
