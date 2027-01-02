import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { AsideComponent } from "./aside/aside.component";


@Component({
  selector: "blog-manage",
  template: `
  <div class="flex flex-row bg-bg-primary">
    <blog-manage-aside></blog-manage-aside>
    <div class="p-7.5">
      <router-outlet />
    </div>
  </div>
  `,
  imports: [
    RouterOutlet,
    AsideComponent
  ],

})
export class ManageComponent {

  constructor() {
    
  }
}