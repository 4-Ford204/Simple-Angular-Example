import { Injectable, inject } from '@angular/core';
import { Observable, finalize, shareReplay, tap } from 'rxjs';

import { APIService } from './api.service';
import { TokenType } from '../enums/token-type.enum';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(APIService);
  private regenerateTokenInProgress: Observable<any> | null = null;

  getAccessToken() {
    return localStorage.getItem(TokenType.ACCESS_TOKEN);
  }

  getRefreshToken() {
    return localStorage.getItem(TokenType.REFRESH_TOKEN);
  }

  getExpiration() {
    return localStorage.getItem(TokenType.EXPIRATION);
  }

  getCurrentUser() {
    return localStorage.getItem(TokenType.CURRENT_USER);
  }

  isExpiredToken(): boolean {
    const accessToken = this.getAccessToken();
    const expiration = this.getExpiration();

    if (!accessToken || !expiration) {
      return true;
    }

    const expirationTime = new Date(expiration).getTime();

    return Number.isNaN(expirationTime) || expirationTime <= Date.now();
  }

  signIn(username: string, password: string): Observable<any> {
    return this.api
      .post<any>('authentication/generatetoken', {
        Name: username,
        Password: password,
      })
      .pipe(
        tap((response) => {
          this.setToken(response);
          localStorage.setItem(TokenType.CURRENT_USER, username);
        })
      );
  }

  regenerateToken(): Observable<any> {
    if (this.regenerateTokenInProgress) {
      return this.regenerateTokenInProgress;
    }

    this.regenerateTokenInProgress = this.api
      .post<any>('authentication/regeneratetoken', {
        Name: this.getCurrentUser(),
        Token: this.getRefreshToken(),
      })
      .pipe(
        tap((response) => this.setToken(response)),
        finalize(() => (this.regenerateTokenInProgress = null)),
        shareReplay(1)
      );

    return this.regenerateTokenInProgress;
  }

  signOut(): void {
    localStorage.removeItem(TokenType.ACCESS_TOKEN);
    localStorage.removeItem(TokenType.REFRESH_TOKEN);
    localStorage.removeItem(TokenType.EXPIRATION);
    localStorage.removeItem(TokenType.CURRENT_USER);
  }

  private setToken(response: any): void {
    if (response?.AccessToken && response?.RefreshToken && response?.Expiration) {
      localStorage.setItem(TokenType.ACCESS_TOKEN, response.AccessToken);
      localStorage.setItem(TokenType.REFRESH_TOKEN, response.RefreshToken);
      localStorage.setItem(TokenType.EXPIRATION, response.Expiration);
    }
  }
}
