import { Component, inject, OnInit, output } from '@angular/core';
import { MatRadioModule } from '@angular/material/radio';
import { CurrencyPipe } from '@angular/common';
import { CheckoutService } from '../../../core/services/checkout.service';
import { CartService } from '../../../core/services/cart.service';
import { DeliveryMethod } from '../../../shared/models/deliveryMethod';
@Component({
  selector: 'app-checkout-delivery',
  imports: [MatRadioModule, CurrencyPipe],
  templateUrl: './checkout-delivery.html',
  styleUrl: './checkout-delivery.css',
})
export class CheckoutDelivery implements OnInit {
  checkoutService = inject(CheckoutService);
  cartService = inject(CartService);
  deliveryComplete = output<boolean>();
  ngOnInit(): void {
    this.checkoutService.getDeliveryMethods().subscribe({
      next: (methods) => {
        const id = this.cartService.cart()?.deliveryMethodId;
        if (id) {
          const result = methods.find((m) => m.id === id);
          if (result) {
            this.cartService.selectedDelivery.set(result);
            this.deliveryComplete.emit(true);
          }
        }
      },
    });
  }
  updateDeliveryMethod(dm: DeliveryMethod) {
    const cart = this.cartService.cart();
    this.cartService.selectedDelivery.set(dm);
    this.deliveryComplete.emit(true);
    if (cart) {
      cart.deliveryMethodId = dm.id;
      this.cartService.setCart(cart).subscribe();
    }
  }
}
