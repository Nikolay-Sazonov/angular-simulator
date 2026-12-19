import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, switchMap, tap } from 'rxjs';
import { IAuth, ILoginPayload, ILoginResponse } from './auth';
import { APP_CONFIG } from '../tokens/app-config.token';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  readonly http = inject(HttpClient);
  private readonly appConfig = inject(APP_CONFIG);
  private readonly apiUrl = 'https://dummyjson.com/auth';

  private currentUserSubject = new BehaviorSubject<IAuth | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  login(payload: ILoginPayload): Observable<IAuth> {
    return this.http.post<ILoginResponse>(`${this.apiUrl}/login`,{
      ...payload,
      expiresInMins: this.appConfig.sessionTimeout,
    }).pipe(
      tap((response) => {
        this.setTokens(response.accessToken, response.refreshToken);
        this.setExpiresAt();
      }),
      switchMap(() => this.getMe()),
      tap(() => {
        this.setLastLogin(new Date().toISOString());
      }),
    );
  }

  getMe(): Observable<IAuth> {
    return this.http
      .get<IAuth>(`${this.apiUrl}/me`)
      .pipe(tap((user) => this.currentUserSubject.next(user)));
  }

  logout(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('tokenExpiresAt')
    this.currentUserSubject.next(null);
  }

  getAccessToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  }

  setTokens(access: string, refresh: string): void {
    localStorage.setItem('accessToken', access);
    localStorage.setItem('refreshToken', refresh);
  }

  isAuthenticated(): boolean {
    const token = this.getAccessToken();
    if(!token) return false;

    const expiresAt = Number(localStorage.getItem('tokenExpiresAt') ?? 0);
    if (expiresAt && Date.now() > expiresAt) {
      this.logout();
      return false;
    }
    return  true;
  }

  getLastLogin(): Date | null {
    const raw = localStorage.getItem('lastLogin');
    return raw ? new Date(raw) : null;
  }

  setLastLogin(iso: string): void {
    localStorage.setItem('lastLogin', iso);
  }

  private setExpiresAt(): void {
    const expiresAt = Date.now() + this.appConfig.sessionTimeout * 60 * 1000;
    localStorage.setItem('tokenExpiresAt', String(expiresAt));
  }
}
