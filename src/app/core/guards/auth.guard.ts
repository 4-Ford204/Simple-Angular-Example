import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';

import { APP_ROUTES } from '../../database/app-route';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';

export const AuthGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return !authService.isExpiredToken()
    ? true
    : authService.regenerateToken().pipe(
        map(() => true),
        catchError(() => {
          authService.signOut();
          return of(router.createUrlTree([APP_ROUTES.SIGN_IN]));
        })
      );
};
