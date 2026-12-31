import { Component } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";


@Component({
  selector: "blog-auth-sidebar",
  templateUrl: "./sidebar.component.html",
  imports: [TranslocoPipe]
})
export class SidebarComponent {
  
}