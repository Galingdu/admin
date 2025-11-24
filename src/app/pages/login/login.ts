import { Component, inject, signal } from '@angular/core';
import { Auth } from '../../services/auth';
import { Router, RouterLink } from '@angular/router';
import {  FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ZardAlertComponent } from '@shared/components/alert/alert.component';
import { DocsService } from 'src/app/services/docs-service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule, ZardAlertComponent, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  
  docsService = inject(DocsService)
  authService = inject(Auth)
  showSuccessAlert =  signal<boolean>(false)
  showErrorAlert = signal<boolean>(false)
  title = 'Login has SuccessFull!';
  description = 'You have successfully logged in to the admin dashboard.';
  errorDescription:string=""
  errorTitle:string="Login Error"
   constructor(private auth:Auth, private router:Router,private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
   }
login() {
  this.docsService.loginUser(this.loginForm.getRawValue()).subscribe({
    next: (res) => {
      this.showSuccessAlert.set(true);
      this.showErrorAlert.set(false);

      this.authService.saveToken(res.token, res.refreshToken);

      setTimeout(() => {
        this.router.navigate(['/dashboard']);
      }, 1000);
    },
    error: (err) => {
      this.showSuccessAlert.set(false);
      this.showErrorAlert.set(true);

      if (err.status === 401) {
        this.errorDescription = "Invalid username or password!";
      } 
      else if (err.status === 400) {
        this.errorDescription = err.error.message; // e.g. username already exists
      }
      else {
        this.errorDescription = "Server error. Please try again later.";
      }

      console.error("Login error:", err);
    }
  });
}

  loginForm: FormGroup;


  onSubmit() {
    if (this.loginForm.valid) {
      this.login();
    } else {
      console.log('❌ Invalid Form');
      this.loginForm.markAllAsTouched();
    }
  }

  get username() {
    return this.loginForm.get('username');
  }

  get password() {
    return this.loginForm.get('password');
  }
}

