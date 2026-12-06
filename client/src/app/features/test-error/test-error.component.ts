import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-test-error',
  imports: [MatButtonModule],
  templateUrl: './test-error.component.html',
  styleUrl: './test-error.component.css',
})
export class TestErrorComponent {
  http = inject(HttpClient);
  validationErrors = signal<string[] | undefined>(undefined);
  baseUrl = 'https://localhost:5001/api/';
  get500Error() {
    return this.http.get(this.baseUrl + 'buggy/internalerror').subscribe({
      next: (res) => console.log(res),
      error: (err) => console.log(err),
    });
  }
  get404Error() {
    return this.http
      .get(this.baseUrl + 'buggy/notfound')
      .subscribe({ next: (res) => console.log(res), error: (err) => console.log(err) });
  }
  get400Error() {
    return this.http
      .get(this.baseUrl + 'buggy/badrequest')
      .subscribe({ next: (res) => console.log(res), error: (err) => console.log(err) });
  }
  get401Error() {
    return this.http
      .get(this.baseUrl + 'buggy/unauthorized')
      .subscribe({ next: (res) => console.log(res), error: (err) => console.log(err) });
  }
  get400ValidationError() {
    return this.http.post(this.baseUrl + 'buggy/validationerror', {}).subscribe({
      next: (res) => console.log(res),
      error: (err) => {
        (this.validationErrors.set(err), console.log(err));
      },
    });
  }
}
