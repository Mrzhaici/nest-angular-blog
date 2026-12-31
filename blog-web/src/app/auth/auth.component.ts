import { Component } from "@angular/core";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { RouterOutlet } from "@angular/router";


@Component({
  selector: "blog-auth",
  templateUrl: "./auth.component.html",
  imports: [
    SidebarComponent,
    RouterOutlet
  ]
})
export class AuthComponent {

}