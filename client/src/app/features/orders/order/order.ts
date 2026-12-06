import { Component, inject, signal, OnInit } from '@angular/core';
import { OrderService } from '../../../core/services/order.service';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Order } from '../../../shared/models/order';

@Component({
  selector: 'app-order',
  imports: [RouterLink, DatePipe, CurrencyPipe],
  templateUrl: './order.html',
  styleUrl: './order.css',
})
export class OrderComponent implements OnInit {
  private orderService = inject(OrderService);
  orders = signal<Order[]>([]);

  ngOnInit(): void {
    this.orderService.getOrdersForUser().subscribe({
      next: (res) => this.orders.set(res),
    });
  }
}
