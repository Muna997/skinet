import { Component, inject, input } from '@angular/core';
import { CartService } from '../../../core/services/cart.service';
import { ConfirmationToken } from '@stripe/stripe-js';
import { CurrencyPipe, JsonPipe } from '@angular/common';
import { PaymentCardPipe } from '../../../shared/pipes/payment-card-pipe';
import { AddressPipe } from '../../../shared/pipes/address-pipe';

@Component({
  selector: 'app-checkout-review',
  imports: [CurrencyPipe, AddressPipe, PaymentCardPipe],
  templateUrl: './checkout-review.html',
  styleUrl: './checkout-review.css',
})
export class CheckoutReview {
  public cartService = inject(CartService);
  confirmationToken = input<ConfirmationToken>();
}
