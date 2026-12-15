import { Routes } from '@angular/router';
import { LayoutCoMponent } from './layout.component';
import { HomeComponent } from './home/home.component';
// 后续在这里 import 你的其他 layout 下页面组件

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
        component: HomeComponent
      }
    ]
  }
];