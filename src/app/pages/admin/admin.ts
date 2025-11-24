import { Component } from '@angular/core';
import { Auth } from '../../services/auth';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-admin',
  imports: [RouterLink],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin {
  constructor(private auth:Auth){}
  logout(){
    this.auth.logout();
  }

}
