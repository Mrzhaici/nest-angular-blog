import { Component } from "@angular/core";
import { HeaderComponent } from "./header/header.component";
import { RouterOutlet } from "@angular/router";
import { FooterComponent } from "./footer/footer.component";


@Component({
  selector: 'blog-layout',
  template: `
    <blog-header />
    <router-outlet />
    <blog-footer />
  `,
  imports: [HeaderComponent, RouterOutlet, FooterComponent],
})
export class LayoutCoMponent {

}