import { LoginRequestDTO, LoginResponseDTO, UserCreateRequestDTO } from './../../DTOs/user-dtos';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'access_token';
  private baseUrl = 'http://localhost:5000/api/';
  private httpHeaders = new HttpHeaders({ 'content-type': 'application/json' });

  constructor(private httpClient: HttpClient) { }

  login(credentials: LoginRequestDTO): Observable<any> {
    return this.httpClient.post<LoginResponseDTO>(
      `${this.baseUrl}login`,
      credentials
    ).pipe(
      tap(response => {
        sessionStorage.setItem(this.TOKEN_KEY, response.access_token);
      })
    );
  }

  getToken(): string | null {
    return sessionStorage.getItem(this.TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  logout(): void {
    sessionStorage.removeItem(this.TOKEN_KEY);
  }

  registerUser(user: UserCreateRequestDTO): Observable<any> {
    return this.httpClient.post(`${this.baseUrl}users`, {
      headers: this.httpHeaders
    });
  }
}
