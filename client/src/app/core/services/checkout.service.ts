import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { DeliveryMethod } from '../../shared/models/deliveryMethod';
import { of, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CheckoutService {
  private http = inject(HttpClient);
  baseUrl = 'https://localhost:5001/api/';
  deliveryMethods: DeliveryMethod[] = [];

  getDeliveryMethods() {
    if (this.deliveryMethods.length > 0) {
      return of(this.deliveryMethods);
    } else {
      return this.http.get<DeliveryMethod[]>(this.baseUrl + 'payments/delivery-methods').pipe(
        map((res) => {
          res.sort((a, b) => {
            return b.price - a.price;
          });
          return (this.deliveryMethods = res);
        }),
      );
    }
  }
}
