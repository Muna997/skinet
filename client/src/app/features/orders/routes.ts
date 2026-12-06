import { Route } from '@angular/router';
import { authGuard } from '../../core/guards/auth-guard';
import { OrderDetailed } from './order-detailed/order-detailed';
import { OrderComponent } from './order/order';

export const orderRoutes: Route[] = [
  {
    path: '',
    component: OrderComponent,
    canActivate: [authGuard],
  },
  {
    path: ':id',
    component: OrderDetailed,
    canActivate: [authGuard],
  },
];
