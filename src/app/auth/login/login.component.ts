import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { PasswordModule } from 'primeng/password';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { catchError, tap, throwError } from 'rxjs';
import { ILoginPayload } from '../auth';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, ButtonModule, InputTextModule, PasswordModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private messageService = inject(MessageService);

  loginForm = this.fb.group({
    username: ['emilys', Validators.required],
    password: ['emilyspass', Validators.required],
  });

  onSubmit(): void {
    if (this.loginForm.invalid) return;
    this.authService
      .login(this.loginForm.getRawValue() as ILoginPayload)
      .pipe(
        tap(() => {
          this.messageService.add({ severity: 'success', summary: 'Успех', detail: 'Вы вошли' });
          this.router.navigate(['/posts']);
        }),
        catchError((err) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Ошибка',
            detail: 'Неверный логин или пароль',
          });
          return throwError(() => err);
        }),
      )
      .subscribe();
  }
}
