import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { ShopComponent } from './features/shop/shop.component';
import { ProductDetailsComponent } from './features/shop/product-details/product-details.component';
import { TestErrorComponent } from './features/test-error/test-error.component';
import { NotFound } from './shared/components/not-found/not-found';
import { ServerError } from './shared/components/server-error/server-error';
import { CartComponent } from './features/cart/cart.component';
import { authGuard } from './core/guards/auth-guard';
import { adminGuard } from './core/guards/admin-guard';
export const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'shop', component: ShopComponent },
  { path: 'shop/:id', component: ProductDetailsComponent },
  { path: 'test-error', component: TestErrorComponent },
  { path: 'server-error', component: ServerError },
  { path: 'cart', component: CartComponent },

  { path: 'not-found', component: NotFound },
  {
    path: 'checkout',
    loadChildren: () => import('./features/checkout/routes').then((m) => m.checkoutRoutes),
  },
  {
    path: 'orders',
    loadChildren: () => import('./features/orders/routes').then((m) => m.orderRoutes),
  },

  {
    path: 'admin',
    loadComponent: () => import('./features/admin/admin').then((c) => c.AdminComponent),
    canActivate: [authGuard, adminGuard],
  },
  {
    path: 'account',
    loadChildren: () => import('./features/account/routes').then((m) => m.accountRoutes),
  },
  { path: '**', redirectTo: 'not-found' },
];
