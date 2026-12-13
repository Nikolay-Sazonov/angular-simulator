import { inject, Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from '@angular/router';
import { IPost } from '../interfaces/post';
import { PostApiService } from '../service/post-api.service';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PostResolver implements Resolve<IPost> {
  private readonly api = inject(PostApiService);

  resolve(route: ActivatedRouteSnapshot, _state: RouterStateSnapshot): Observable<IPost> {
    const id = Number(route.paramMap.get('id'));
    return this.api.getPost(id);
  }
}
