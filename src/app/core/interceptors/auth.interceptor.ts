import { HttpErrorResponse, HttpInterceptorFn, HttpStatusCode } from '@angular/common/http';
import { catchError, switchMap, throwError } from 'rxjs';

import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';

const noAuthOrigins = new Set(['https://api.openweathermap.org']);

export const AuthInterceptor: HttpInterceptorFn = (request, next) => {
  const requestURL = new URL(request.url, window.location.origin);

  if (noAuthOrigins.has(requestURL.origin)) {
    return next(request);
  }

  const authService = inject(AuthService);
  const token = authService.getAccessToken();

  return next(
    !token
      ? request
      : request.clone({
          setHeaders: {
            Authorization: `Bearer ${token}`,
          },
        })
  ).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status !== HttpStatusCode.Unauthorized) {
        return throwError(() => error);
      }

      return authService.regenerateToken().pipe(
        switchMap((response) =>
          next(
            request.clone({
              setHeaders: {
                Authorization: `Bearer ${response.AccessToken}`,
              },
            })
          )
        )
      );
    })
  );
};
