import { Routes } from '@angular/router';
import { authGuard } from './auth/auth.guard';
import { adminGuard } from './auth/admin.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login.component').then((m) => m.LoginComponent),
  },

  {
    path: '',
    canActivate: [authGuard],
    children: [
      {
        path: 'posts',
        canActivate: [adminGuard],
        loadChildren: () => import('./features/posts/post.routes').then((m) => m.POSTS_ROUTES),
      },
      {
        path: 'users',
        canActivate: [adminGuard],
        loadComponent: () =>
          import('../users-page/users-page.component').then((m) => m.UsersPageComponent),
      },
      {
        path: 'home',
        loadComponent: () =>
          import('../home-page/home-page.component').then((m) => m.HomePageComponent),
      },
      {
        path: '**',
        loadComponent: () =>
          import('../not-found-page/not-found-page.component').then((m) => m.NotFoundPageComponent),
      },

      { path: '', redirectTo: 'home', pathMatch: 'full' },
    ],
  },
];
