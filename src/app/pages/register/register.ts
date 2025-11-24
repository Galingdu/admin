import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { DocsService } from 'src/app/services/docs-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
})
export class RegisterComponent {
  route = inject(Router)
  fb = inject(FormBuilder);
  docsService = inject(DocsService)
  form = this.fb.group({
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });
 

onSubmit() {
  if (this.form.valid) {
    console.log('Form submitted:', this.form.value);
    this.docsService.createUserRegister(this.form.getRawValue()).subscribe({
      next: (res) => {
        console.log('User registered successfully:', res);
        this.route.navigate(['/login'])
        // TODO: Show success toast or redirect
      },
      error: (err) => {
        console.error('Error registering user:', err);
        // TODO: Show error message to user
      }
    });
  }
}
}