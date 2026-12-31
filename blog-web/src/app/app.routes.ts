import { Routes } from '@angular/router';
import { App } from './app';
import { authGuard } from '@common/auth.guard';

export const routes: Routes = [
  {
    path: '',
    component: App,
    children: [
      {
        path: '',
        loadChildren: () => import('./layout/layout.router').then(m => m.layoutRoutes)
      },
      {
        path: "auth",
        loadChildren: () => import('./auth/auth.router').then(m => m.AuthRoutes),
        data: {
          title: "blog.management.auth.title"
        }
      },
      {
        path: 'management',
        canActivate: [authGuard],
        loadChildren: () => import('./manage/manage.router').then(m => m.manageRoutes),
      }
    ]
  }
];