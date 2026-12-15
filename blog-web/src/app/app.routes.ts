import { Routes } from '@angular/router';
import { App } from './app';

export const routes: Routes = [
  {
    path: '',
    component: App,
    children: [
      {
        path: '',
        loadChildren: () => import('./layout/layout.router').then(m => m.layoutRoutes)
      }
    ]
  }
];