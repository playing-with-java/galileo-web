import { Injectable } from '@angular/core';

const TOKEN_KEY = 'galileo.access-token';

@Injectable({ providedIn: 'root' })
export class TokenStorageService {
  get token(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }
  set(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
  }
  clear(): void {
    localStorage.removeItem(TOKEN_KEY);
  }
}
