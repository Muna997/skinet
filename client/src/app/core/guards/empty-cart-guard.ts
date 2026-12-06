import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { CartService } from '../services/cart.service';
import { SnackbarService } from '../services/snackbar.service';

export const emptyCartGuard: CanActivateFn = (route, state) => {
  const cartService = inject(CartService);
  const snackbarService = inject(SnackbarService);
  const router = inject(Router);

  if (!cartService.cart() || cartService.itemCount() == 0) {
    snackbarService.error('Your cart is empty');
    router.navigateByUrl('/shop');
    return false;
  }
  return true;
};
