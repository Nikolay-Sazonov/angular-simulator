import { inject, Injectable, signal } from '@angular/core';
import { PostApiService } from './post-api.service';
import { MessageService } from 'primeng/api';
import { IPost } from '../interfaces/post';
import { catchError, finalize, tap, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  private readonly api = inject(PostApiService);
  private readonly messageService = inject(MessageService);

  readonly posts = signal<IPost[]>([]);
  readonly total = signal(0);
  readonly loading = signal(false);

  loadPage(page: number, size: number): void {
    const skip = page * size;
    this.loading.set(true);
    this.api
      .getPosts(size, skip)
      .pipe(
        tap((res) => {
          this.posts.set(res.posts);
          this.total.set(res.total);
        }),
        catchError((err) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Ошибка загрузки',
            detail: 'Не удалось загрузить список постов',
          });
          return throwError(() => err);
        }),
        finalize(() => this.loading.set(false)),
      )
      .subscribe();
  }

  delete(id: number, onSuccess: () => void): void {
    this.api
      .deletePost(id)
      .pipe(
        tap(() => {
          this.messageService.add({
            severity: 'success',
            summary: 'Удалено',
            detail: 'Пост удалён',
          });
          onSuccess();
        }),
        catchError((err) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Ошибка',
            detail: 'Не удалось удалить пост',
          });
          return throwError(() => err);
        }),
      )
      .subscribe();
  }

  update(id: number, payload: Partial<IPost>, onSuccess: () => void): void {
    this.api
      .updatePost(id, payload)
      .pipe(
        tap(() => {
          this.messageService.add({
            severity: 'success',
            summary: 'Сохранено',
            detail: 'пост обнавлён',
          });
          onSuccess();
        }),
        catchError((err) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Ошибка',
            detail: 'Не удалось сохранить изменения',
          });
          return throwError(() => err);
        }),
      )
      .subscribe();
  }
}
