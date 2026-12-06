import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Cart, CartItem, Coupon } from '../../shared/models/cart';
import { tap } from 'rxjs';
import { Product } from '../../shared/models/product';
import { DeliveryMethod } from '../../shared/models/deliveryMethod';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private http = inject(HttpClient);
  cart = signal<Cart | null>(null);
  selectedDelivery = signal<DeliveryMethod | null>(null);
  baseUrl = 'https://localhost:5001/api/';

  itemCount = computed(
    () =>
      this.cart()?.items.reduce((total, item) => {
        return total + item.quantity;
      }, 0) ?? 0,
  );
  applyDiscount(code: string) {
    return this.http.get<Coupon>(this.baseUrl + 'coupons/' + code);
  }
  getCart(id: string) {
    return this.http
      .get<Cart>(this.baseUrl + 'cart?id=' + id)
      .pipe(tap((res) => this.cart.set(res)));
  }
  setCart(cart: Cart) {
    return this.http.post<Cart>(this.baseUrl + 'cart', cart).pipe(tap((res) => this.cart.set(res)));
  }
  addItemToCart(item: CartItem | Product, quantity = 1) {
    const cart = this.cart() ?? this.createCart();
    if (this.isProduct(item)) {
      item = this.mapProductToCartItem(item);
    }
    cart.items = this.addOrUpdateItem(cart.items, item, quantity);
    this.setCart(cart).subscribe();
  }
  private isProduct(item: CartItem | Product): item is Product {
    return (item as Product).id !== undefined;
  }
  private createCart() {
    const newCart = new Cart();
    localStorage.setItem('cart_id', newCart.id);
    return newCart;
  }

  private mapProductToCartItem(product: Product): CartItem {
    return {
      productId: product.id,
      productName: product.name,
      price: product.price,
      quantity: 0,
      pictureUrl: product.pictureUrl,
      brand: product.brand,
      type: product.type,
    };
  }
  private addOrUpdateItem(items: CartItem[], item: CartItem, quantity: number): CartItem[] {
    const index = items.findIndex((i) => i.productId === item.productId);
    if (index === -1) {
      item.quantity = quantity;
      items.push(item);
    } else {
      items[index].quantity += quantity;
    }
    return items;
  }

  deleteCart() {
    return this.http.delete(this.baseUrl + 'cart?id=' + this.cart()?.id).subscribe({
      next: () => {
        localStorage.removeItem('cart_id');
        this.cart.set(null);
      },
    });
  }

  removeItemFromCart(productId: number, quantity = 1) {
    const cart = this.cart();
    if (!cart) return;

    const index = cart.items.findIndex((i) => i.productId === productId);

    if (index !== -1) {
      if (cart.items[index].quantity > quantity) {
        cart.items[index].quantity -= quantity;
      } else {
        cart.items.splice(index, 1);
      }

      if (cart.items.length === 0) {
        this.deleteCart();
      } else {
        this.setCart(cart).subscribe();
      }
    }
  }

  totals = computed(() => {
    const cart = this.cart();
    const selectedDelivery = this.selectedDelivery();
    if (!cart) return null;

    const subtotal = cart.items.reduce((sum, item) => {
      return sum + item.price * item.quantity;
    }, 0);

    const shipping = selectedDelivery?.price ?? 0;
    let discount = 0;
    if (this.cart()?.coupon) {
      if (this.cart()?.coupon?.amountOff) {
        discount = this.cart()?.coupon?.amountOff ?? 0;
      } else if (this.cart()?.coupon?.percentOff) {
        const percentOff = this.cart()?.coupon?.percentOff ?? 0;
        discount = (subtotal * percentOff) / 100;
      }
    }
    const total = subtotal + shipping - discount;

    return { subtotal, shipping, discount, total };
  });
}
