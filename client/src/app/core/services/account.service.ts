import { HttpClient, HttpParams } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Address, User } from '../../shared/models/user';
import { map, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private http = inject(HttpClient);
  currentUser = signal<User | null>(null);
  baseUrl = 'https://localhost:5001/api/';

  login(values: any) {
    let params = new HttpParams();
    params = params.append('useCookies', true);
    return this.http.post<User>(this.baseUrl + 'login', values, { params });
  }
  register(values: any) {
    return this.http.post<User>(this.baseUrl + 'account/register', values);
  }
  getUserInfo() {
    return this.http.get<User>(this.baseUrl + 'account/user-info').pipe(
      map((res) => {
        this.currentUser.set(res);
        return res;
      }),
    );
  }
  logout() {
    return this.http.post(this.baseUrl + 'account/logout', {});
  }
  getAuthState() {
    return this.http.get<{ isAuthenticated: boolean }>(this.baseUrl + 'account/auth-status');
  }
  updateAddress(address: Address) {
    return this.http.post(this.baseUrl + 'account/address', address).pipe(
      tap(() => {
        this.currentUser.update((user) => (user ? { ...user, address } : user));
      }),
    );
  }

  isAdmin = computed(() => {
    const roles = this.currentUser()?.roles;
    if (!roles) return false;
    if (Array.isArray(roles)) {
      return roles.includes('Admin');
    }

    return roles === 'Admin';
  });
}
