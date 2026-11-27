import { LoginRequestDTO, UserCreateRequestDTO } from './../../DTOs/user-dtos';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://localhost:5000/api/';
  private httpHeaders = new HttpHeaders({ 'content-type': 'application/json' });

  constructor(private httpClient: HttpClient) { }

  login(credencials: LoginRequestDTO): Observable<any> {
    return this.httpClient.post(`${this.baseUrl}login`, {
      headers: this.httpHeaders
    });
  }

  registerUser(user: UserCreateRequestDTO): Observable<any> {
    return this.httpClient.post(`${this.baseUrl}users`, {
      headers: this.httpHeaders
    });
  }
}
