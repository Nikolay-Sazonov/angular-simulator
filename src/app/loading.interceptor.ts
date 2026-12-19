import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, tap, throwError } from 'rxjs';
import { APP_CONFIG } from './tokens/app-config.token';

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  
  const config = inject(APP_CONFIG);

  if(!config.enableLogs) {
    return next(req);
  }
  
  const started = Date.now();
  console.warn(`➡️ [HTTP] ${req.method} ${req.url}`);

  return next(req).pipe(
    tap((event) => {
      if (event.type === 4) {
        const elapsed = Date.now() - started;
        console.warn(`✅ [HTTP] ${req.method} ${req.url} → Status: ${event.status} (${elapsed}ms)`);
      }
    }),
    catchError((error: HttpErrorResponse) => {
      const elapsed = Date.now() - started;
      console.error(
        `❌ [HTTP] ${req.method} ${req.url} → Error: ${error.status} ${error.statusText} (${elapsed}ms)`,
      );
      return throwError(() => error);
    }),
  );
};
