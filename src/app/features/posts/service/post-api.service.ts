import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IPostResponse } from '../interfaces/post-response';
import { IPost } from '../interfaces/post';

@Injectable({
  providedIn: 'root',
})
export class PostApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://dummyjson.com/posts'
  
  getPosts (limit: number, skip: number): Observable<IPostResponse> {
    const params = new HttpParams()
    .set('limit', limit)
    .set('skip', skip);
    return this.http.get<IPostResponse>(this.baseUrl, {params});
  }

  getPost(id: number):  Observable<IPost> {
    return this.http.get<IPost>(`${this.baseUrl}/${id}`);
  }

  createPost(payload: Partial<IPost>): Observable<IPost> {
    return this.http.post<IPost>(`${this.baseUrl}/add`, payload);
  }

  updatePost(id: number, payload: Partial<IPost>): Observable<IPost> {
    return this.http.put<IPost>(`${this.baseUrl}/${id}`, payload);
  }

  deletePost(id: number): Observable<IPost> {
    return this.http.delete<IPost>(`${this.baseUrl}/${id}`);
  }
}
