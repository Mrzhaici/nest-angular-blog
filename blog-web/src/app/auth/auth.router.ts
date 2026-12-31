import { Routes } from "@angular/router";
import { LoginComponent } from "./logIn/login.component";
import { AuthComponent } from "./auth.component";



export const AuthRoutes: Routes = [
  {
    path: '',
    component: AuthComponent,
    children: [
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
      },
      {
        path: 'login',
        component: LoginComponent
      }
    ]
  }
]