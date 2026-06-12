import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { inject } from '@angular/core';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const toastr = inject(ToastrService)
  const token = localStorage.getItem("AUTH_TOKEN");
  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let message;
      if (error.error && error.error.message){
        message = error.error.message;
      } else {
        message = "Ein Unbekannter Fehler ist aufgetreten";
      }
      toastr.error(message, "Fehler")

      return throwError(() => error);

    }),
  );
};
