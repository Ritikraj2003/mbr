import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private _token = signal<string | null>(localStorage.getItem('token'));
  public currentUser = signal<any>(null);
  public isAuthenticated = computed(() => !!this._token());

  constructor(private http: HttpClient) {}

  login(credentials: any): Observable<any> {
    // Mock login for now
    return of({ token: 'mock-jwt-token', user: { name: 'Admin', role: 'admin' } }).pipe(
      tap(res => {
        this.setToken(res.token);
        this.currentUser.set(res.user);
      })
    );
  }

  logout(): void {
    this._token.set(null);
    this.currentUser.set(null);
    localStorage.removeItem('token');
  }

  setToken(token: string): void {
    this._token.set(token);
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return this._token();
  }
}
