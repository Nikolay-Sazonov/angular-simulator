import { Component, inject } from '@angular/core';
import { PostApiService } from '../../service/post-api.service';
import { Router, RouterLink } from '@angular/router';
import { MessageService } from 'primeng/api';
import { catchError, tap, throwError } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';

@Component({
  selector: 'app-post-create',
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    ButtonModule,
    InputTextModule,
    InputNumberModule,
  ],
  templateUrl: './post-create.component.html',
  styleUrl: './post-create.component.scss',
})
export class PostCreateComponent {
  private readonly api = inject(PostApiService);
  private readonly router = inject(Router);
  private readonly messageService = inject(MessageService);

  form = { title: '', body: '', tags: '', views: 0, userId: 1 };

  submit(): void {
    const payload = {
      title: this.form.title,
      body: this.form.body,
      tags: this.form.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      views: this.form.views,
      userId: this.form.userId,
    };

    this.api
      .createPost(payload)
      .pipe(
        tap(() => {
          this.messageService.add({
            severity: 'success',
            summary: 'Создано',
            detail: 'Пост создан',
          });
          this.router.navigate(['/posts']);
        }),
        catchError((err) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Ошибка',
            detail: 'Не удалось создать пост',
          });
          return throwError(() => err);
        }),
      )
      .subscribe();
  }
}
