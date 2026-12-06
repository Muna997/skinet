import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class BusyService {
  loading = signal<boolean>(false);
  busyRequestCount = 0;

  busy() {
    this.loading.set(true);
    this.busyRequestCount = this.busyRequestCount + 1;
  }
  idle() {
    this.busyRequestCount = this.busyRequestCount - 1;
    if (this.busyRequestCount <= 0) {
      this.busyRequestCount = 0;
      this.loading.set(false);
    }
  }
}
