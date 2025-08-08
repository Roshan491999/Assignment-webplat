import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {
  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private messageService: MessageService
  ) {}

 
    login() {
      if (this.loginForm.valid) {
        this.http.get<any>('https://dummyjson.com/users').subscribe({
          next: (res) => {
            const user = res.users.find(
              (u: any) =>
                u.username === this.loginForm.value.username &&
                u.password === this.loginForm.value.password
            );
    
            if (user) {
            
              localStorage.setItem('token', 'dummy-token');
              localStorage.setItem('user', JSON.stringify(user));
              this.router.navigate(['/profile']);
            } else {
              this.messageService.add({
                severity: 'error',
                summary: 'Login Failed',
                detail: 'Invalid username or password'
              });
            }
          },
          error: () => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Failed to fetch users'
            });
          }
        });
      }
     
    }
    
}