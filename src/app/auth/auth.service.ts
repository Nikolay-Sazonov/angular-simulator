import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { IAuth, ILoginPayload, ILoginResponse } from './auth';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
   readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://dummyjson.com/auth'
  
  private currentUserSubject = new BehaviorSubject<IAuth | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  login(payload: ILoginPayload): Observable<ILoginResponse> {
    return this.http.post<ILoginResponse>(`${this.apiUrl}/login` , payload).pipe(
      tap((response) => {
        this.setTokens(response.accessToken, response.refreshToken);
        const {accessToken, refreshToken, ...user } = response;
        this.currentUserSubject.next(user);
      })
    );
  }

  getMe(): Observable<IAuth> {
    return this.http.get<IAuth>(`${this.apiUrl}/me`).pipe(
      tap((user) => this.currentUserSubject.next(user))
    );
  }

  logout(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    this.currentUserSubject.next(null);
  }

  getAccessToken():string | null {
     return localStorage.getItem('accessToken');
  }

  getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  }

  setTokens(access: string, refresh: string): void {
    localStorage.setItem('accessToken', access);
    localStorage.setItem('refreshToken', refresh);
  }
  
  isAuthenticated(): boolean{
    return !!this.getAccessToken();
  }
}
