import { Component, inject, OnInit, signal } from '@angular/core';
import { OrderService } from '../../../core/services/order.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Order } from '../../../shared/models/order';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { AddressPipe } from '../../../shared/pipes/address-pipe';
import { PaymentCardPipe } from '../../../shared/pipes/payment-card-pipe';

@Component({
  selector: 'app-order-detailed',
  imports: [
    MatCardModule,
    MatButtonModule,
    RouterLink,
    DatePipe,
    CurrencyPipe,
    AddressPipe,
    PaymentCardPipe,
  ],
  templateUrl: './order-detailed.html',
  styleUrl: './order-detailed.css',
})
export class OrderDetailed implements OnInit {
  private orderService = inject(OrderService);
  private route = inject(ActivatedRoute);
  order = signal<Order | null>(null);
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      return;
    }
    this.orderService.getOrderDetailed(+id).subscribe({
      next: (res) => {
        this.order.set(res);
      },
    });
  }
}
