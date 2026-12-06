import { DatePipe, CurrencyPipe } from '@angular/common';
import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterLink } from '@angular/router';
import { AddressPipe } from '../../../shared/pipes/address-pipe';
import { PaymentCardPipe } from '../../../shared/pipes/payment-card-pipe';
import { OrderService } from '../../../core/services/order.service';
import { Order } from '../../../shared/models/order';

@Component({
  selector: 'app-checkout-success',
  imports: [
    RouterLink,
    MatButtonModule,
    DatePipe,
    CurrencyPipe,
    AddressPipe,
    PaymentCardPipe,
    MatProgressSpinnerModule,
  ],
  templateUrl: './checkout-success.html',
  styleUrl: './checkout-success.css',
})
export class CheckoutSuccess implements OnInit, OnDestroy {
  private orderService = inject(OrderService);
  order = signal<Order | null>(null);

  ngOnInit(): void {
    const id = this.orderService.lastOrderId;
    if (id) {
      this.orderService.getOrderDetailed(id).subscribe({
        next: (res) => {
          this.order.set(res);
        },
      });
    }
  }
  ngOnDestroy(): void {
    this.orderService.orderComplete = false;
    this.orderService.lastOrderId = undefined;
  }
}
