import { Component, ChangeDetectionStrategy } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { AsideComponent } from "./aside/aside.component";


@Component({
  selector: "blog-manage",
  template: `
  <blog-manage-aside></blog-manage-aside>
  <router-outlet />
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    RouterOutlet,
    AsideComponent
  ],

})
export class ManageComponent {

  constructor() {
    
  }
}