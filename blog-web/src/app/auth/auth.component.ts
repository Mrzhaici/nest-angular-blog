import { Component, ChangeDetectionStrategy } from "@angular/core";
import { SidebarComponent } from "./sidebar/sidebar.component";


@Component({
  selector: "blog-auth",
  templateUrl: "./auth.component.html",
  imports: [
    SidebarComponent
  ]
})
export class AuthComponent {

}