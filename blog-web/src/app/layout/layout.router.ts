import { Routes } from '@angular/router';
import { LayoutCoMponent } from './layout.component';
import { HomeComponent } from './home/home.component';


export const layoutRoutes: Routes = [
  {
    path: '',
    component: LayoutCoMponent,
    children: [
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      },
      {
        path: 'home',
        component: HomeComponent,
        data: {
          title: 'blog.home.title'
        }
      },
      {
        path: 'article',
        loadComponent: () => import('./article/article.component').then(m => m.ArticleComponent),
        data: {
          title: 'blog.article.title'
        }
      },
      {
        path: 'photography',
        loadComponent: () => import('./photography/photography.component').then(m => m.PhotographyComponent),
        data: {
          title: 'blog.photography.title'
        }
      },
      {
        path: 'message',
        loadComponent: () => import('./message/message.component').then(m => m.MessageComponent),
        data: {
          title: 'blog.message.title'
        }
      }
    ]
  }
];