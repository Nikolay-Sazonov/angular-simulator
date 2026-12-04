import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'posts',
    loadChildren: () => import('./features/posts/post.routes').then(m => m.POSTS_ROUUTES)
  },
  { path: '', redirectTo: 'posts', pathMatch: 'full' }
  // {
  //   path: '',
  //   loadComponent: () => import('../home-page/home-page.component').then((m) => m.HomePageComponent)
  // },
  // {
  //   path: 'users',
  //   loadComponent: () => import('../users-page/users-page.component').then((m) => m.UsersPageComponent)
  // },
  // {
  //   path: 'us', 
  //   loadComponent: () => import('./user-create/user-create.component').then((m) => m.UserCreateComponent)
  // },
  // {
  //   path: '**',
  //   loadComponent: () => import('../not-found-page/not-found-page.component').then((m) => m.NotFoundPageComponent)
  // },
];
