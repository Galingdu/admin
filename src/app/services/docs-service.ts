import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DocsModel as data } from '../models/docs-model';
import { environment } from 'src/environments/environment.development';
import {  userLoginRequest, userLoginResponse, userRegisterModel } from '../models/user-model';


@Injectable({
  providedIn: 'root'
})
export class DocsService {
  private http = inject(HttpClient);
  private apiUrl:string = environment.apiUrl;
   getUsers(): Observable<data[]> {
    return this.http.get<data[]>(`${this.apiUrl}/api/product`);
  }
  getProductById(id:string):Observable<data>{
    return this.http.get<data>(`${this.apiUrl}/api/product/${id}`);

  }
  createUserRegister(data:userRegisterModel):Observable<userRegisterModel>{
    return this.http.post<userRegisterModel>(`${this.apiUrl}/api/user/register`,data);
  }
  loginUser(data:userLoginRequest):Observable<userLoginResponse>{
    return this.http.post<userLoginResponse>(`${this.apiUrl}/api/user/login`,data);
  }
}
