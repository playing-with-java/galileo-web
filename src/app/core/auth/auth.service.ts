import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '@environments/environment';
import { LoginRequest, LoginResponse } from '../models/api.models';
import { TokenStorageService } from './token-storage.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly tokenStorage = inject(TokenStorageService);
  readonly isAuthenticated = (): boolean => this.tokenStorage.token !== null;

  login(payload: LoginRequest): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${environment.apiBaseUrl}/auth/login`, payload)
      .pipe(tap(({ accessToken }) => this.tokenStorage.set(accessToken)));
  }

  logout(): void {
    this.tokenStorage.clear();
  }
}
