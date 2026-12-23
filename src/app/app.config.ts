import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { providePrimeNG } from 'primeng/config';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import Aura from '@primeng/themes/aura';
import { loadingInterceptor } from './loading.interceptor';
import { errorInterceptor } from './error.interceptor';
import { authInterceptor } from './auth/auth.interceptor';
import { AuthService } from './auth/auth.service';
import { catchError, of } from 'rxjs';
import { MessageService } from 'primeng/api';
import { DATE_FORMAT } from './tokens/date-format.token';
import { APP_CONFIG } from './tokens/app-config.token';
import { IAppConfig } from './interfaces/app-config';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideZoneChangeDetection(),
    provideHttpClient(withInterceptors([loadingInterceptor, errorInterceptor, authInterceptor])),
    MessageService,
    providePrimeNG({
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: '.p-dark',
        },
      },
    }),
    provideAppInitializer(() => {
      const authService = inject(AuthService);
      if (authService.getAccessToken()) {
        return authService.getMe().pipe(
          catchError(() => {
            authService.logout();
            return of(null);
          }),
        );
      }
      return of(null);
    }),
    {provide: DATE_FORMAT, useValue: 'dd.MM.yyyy HH:mm'},
    {provide: APP_CONFIG,
      useValue: {
        companyName: 'румтибет',
        enableLogs: true,
        enableNotifications: true,
        enableTheming: true,
        sessionTimeout: 3600,
      } as IAppConfig,
    },
  ],
};
