import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Pagination } from '../../shared/models/pagination';
import { Product } from '../../shared/models/product';
import { ShopParams } from '../../shared/models/shopParams';
@Injectable({
  providedIn: 'root',
})
export class ShopService {
  private http = inject(HttpClient);
  baseUrl = 'https://localhost:5001/api/';
  brands: string[] = [];
  types: string[] = [];
  getProducts(shopParams: ShopParams) {
    let params = new HttpParams();
    if (shopParams.brands && shopParams.brands.length > 0) {
      params = params.append('brands', shopParams.brands.join(','));
    }
    if (shopParams.types && shopParams.types.length > 0) {
      params = params.append('types', shopParams.types.join(','));
    }
    if (shopParams.sort) {
      params = params.append('sort', shopParams.sort);
    }
    if (shopParams.search) {
      params = params.append('search', shopParams.search);
    }
    if (shopParams.pageIndex) {
      params = params.append('pageIndex', shopParams.pageIndex);
    }

    if (shopParams.pageSize) {
      params = params.append('pageSize', shopParams.pageSize);
    }

    return this.http.get<Pagination<Product>>(this.baseUrl + 'products', { params });
  }
  getProduct(id: number) {
    return this.http.get<Product>(this.baseUrl + 'products/' + id);
  }
  getBrands() {
    if (this.brands.length) return;
    return this.http.get<string[]>(this.baseUrl + 'products/brands').subscribe({
      next: (res) => {
        this.brands = res;
      },
    });
  }

  getTypes() {
    if (this.types.length) return;
    return this.http.get<string[]>(this.baseUrl + 'products/types').subscribe({
      next: (res) => {
        this.types = res;
      },
    });
  }
}
