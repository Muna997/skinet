import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { ShopComponent } from './features/shop/shop.component';
import { ProductDetailsComponent } from './features/shop/product-details/product-details.component';
import { TestErrorComponent } from './features/test-error/test-error.component';
import { NotFound } from './shared/components/not-found/not-found';
import { ServerError } from './shared/components/server-error/server-error';
import { CartComponent } from './features/cart/cart.component';
import { Login } from './features/account/login/login';
import { Register } from './features/account/register/register';
import { Checkout } from './features/checkout/checkout';
import { authGuard } from './core/guards/auth-guard';
import { emptyCartGuard } from './core/guards/empty-cart-guard';
import { CheckoutSuccess } from './features/checkout/checkout-success/checkout-success';
import { orderCompleteGuard } from './core/guards/order-complete-guard';
import { OrderComponent } from './features/orders/order/order';
import { OrderDetailed } from './features/orders/order-detailed/order-detailed';
import { AdminComponent } from './features/admin/admin';
import { adminGuard } from './core/guards/admin-guard';

export const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'shop', component: ShopComponent },
  { path: 'shop/:id', component: ProductDetailsComponent },
  { path: 'test-error', component: TestErrorComponent },
  { path: 'server-error', component: ServerError },
  { path: 'cart', component: CartComponent },
  { path: 'account/login', component: Login },
  { path: 'account/register', component: Register },
  { path: 'not-found', component: NotFound },
  { path: 'checkout', component: Checkout, canActivate: [authGuard, emptyCartGuard] },
  {
    path: 'checkout/success',
    component: CheckoutSuccess,
    canActivate: [authGuard, orderCompleteGuard],
  },
  {
    path: 'orders',
    component: OrderComponent,
    canActivate: [authGuard],
  },
  {
    path: 'orders/:id',
    component: OrderDetailed,
    canActivate: [authGuard],
  },
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [authGuard, adminGuard],
  },
  { path: '**', redirectTo: 'not-found' },
];
