import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private http = inject(HttpClient);
  private apiUrl :string = environment.apiUrl;
  logout(){
    localStorage.removeItem('access_token');
  }
  saveToken(token:string,refresh_token:string){
    localStorage.setItem('access_token', token);
    localStorage.setItem('refresh_token', refresh_token);
  }
  getUser(){
    const token = this.getAccessToken();
    if(!token) return null;
    const payload = token.split('.')[1];
    const decodedPayload = atob(payload);
    return JSON.parse(decodedPayload);
    
  }

  getAccessToken(){
    return localStorage.getItem('access_token');
  }
  getRefreshToken(){
    return localStorage.getItem('refresh_token');
  }
  setAccessToken(token:string){
    localStorage.setItem('access_token', token);
  }
  isLoggedIn(){
    return !!this.getAccessToken();
  }
  refreshAccessToken(){
    const refresh_token = this.getRefreshToken();
    return this.http.post<{accessToken:string}>(`${this.apiUrl}/api/user/refresh-token`,{refresh_token});
  }
}
