import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { SnackbarService } from '../services/snackbar.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const snackbarService = inject(SnackbarService);
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      console.log(error);
      if (error.status === 400 || error.status === 401) {
        if (error.error.errors) {
          const modelStateErrors: string[][] = [];
          for (const key in error.error.errors) {
            modelStateErrors.push(error.error.errors[key]);
          }
          throw modelStateErrors.flat();
        } else {
          snackbarService.error(error.error.title || error.error);
        }
      }
      if (error.status === 404) {
        router.navigateByUrl('/not-found');
      }

      if (error.status === 500) {
        router.navigateByUrl('/server-error', {
          state: { error: error.error },
        });
      }

      return throwError(() => error);
    }),
  );
};
