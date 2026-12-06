import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ShopService } from '../../../core/services/shop.service';
import { Product } from '../../../shared/models/product';
import { CurrencyPipe } from '@angular/common';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CartService } from '../../../core/services/cart.service';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-product-details',
  imports: [
    CurrencyPipe,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
  ],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent implements OnInit {
  activatedRoute = inject(ActivatedRoute);
  shopService = inject(ShopService);
  cartService = inject(CartService);
  quantityInCart = 0;
  quantity = 1;
  product = signal<Product | null>(null);

  id: number = 0;
  ngOnInit(): void {
    this.loadProduct();
  }
  loadProduct() {
    this.id = Number(this.activatedRoute.snapshot.paramMap.get('id'));
    if (this.id) {
      this.shopService.getProduct(this.id).subscribe({
        next: (res) => {
          this.product.set(res);
          this.updateQuantityInBasket();
        },
      });
    }
  }

  updateQuantityInBasket() {
    const item = this.cartService
      .cart()
      ?.items.find((item) => item.productId === this.product()?.id);
    this.quantityInCart = item?.quantity || 0;
    this.quantity = this.quantityInCart || 1;
  }

  updateCart() {
    const product = this.product();
    if (!product) return;

    if (this.quantity > this.quantityInCart) {
      const itemsToAdd = this.quantity - this.quantityInCart;
      this.quantityInCart += itemsToAdd;
      this.cartService.addItemToCart(product, itemsToAdd);
    } else {
      const itemsToRemove = this.quantityInCart - this.quantity;
      this.quantityInCart -= itemsToRemove;
      this.cartService.removeItemFromCart(product.id, itemsToRemove);
    }
  }
  getButtonText() {
    return this.quantityInCart > 0 ? 'Update Cart' : 'Add to Cart';
  }
}
