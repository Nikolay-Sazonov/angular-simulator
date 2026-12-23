import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';
import { catchError, switchMap, throwError } from 'rxjs';
import { ILoginResponse } from './auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const token = authService.getAccessToken();


  let authReq = req;
  if (token) {
    authReq = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` },
    });
  }

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && !req.url.includes('/login') && !req.url.includes('/refresh')) {
        const refreshToken = authService.getRefreshToken();

        if (refreshToken) {
          return authService.http
            .post<ILoginResponse>('https://dummyjson.com/auth/refresh', {
              refreshToken: refreshToken,
              expiresInMins: 30,
            })
            .pipe(
              switchMap((res) => {
                authService.setTokens(res.accessToken, res.refreshToken);
                const retryReq = req.clone({
                  setHeaders: { Authorization: 'Bearer ${res.accessToken}' },
                });
                return next(retryReq);
              }),
              catchError((refrereshError) => {
                authService.logout();
                router.navigate(['/login']);
                return throwError(() => refrereshError);
              }),
            );
        } else {
          authService.logout();
          router.navigate(['/login']);
        }
      }
      return throwError(() => error);
    }),
  );
};
