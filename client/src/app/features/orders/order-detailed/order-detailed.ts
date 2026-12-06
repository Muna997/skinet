import { Component, inject, OnInit, signal } from '@angular/core';
import { OrderService } from '../../../core/services/order.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Order } from '../../../shared/models/order';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { AddressPipe } from '../../../shared/pipes/address-pipe';
import { PaymentCardPipe } from '../../../shared/pipes/payment-card-pipe';
import { AccountService } from '../../../core/services/account.service';
import { AdminService } from '../../../core/services/admin.service';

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
  private accountService = inject(AccountService);
  private adminService = inject(AdminService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  buttonText = 'Return to orders';
  order = signal<Order | null>(null);
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      return;
    }

    let order$;

    if (this.accountService.isAdmin()) {
      this.buttonText = 'Return to admin';
      order$ = this.adminService.getOrder(+id);
    } else {
      order$ = this.orderService.getOrderDetailed(+id);
    }

    order$.subscribe({
      next: (res) => {
        this.order.set(res);
      },
    });
  }
  onReturnClick() {
    if (this.accountService.isAdmin()) {
      this.router.navigateByUrl('/admin');
    } else {
      this.router.navigateByUrl('/orders');
    }
  }
}
