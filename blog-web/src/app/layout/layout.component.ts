import { Component, ChangeDetectionStrategy } from "@angular/core";
import { HeaderComponent } from "./header/header.component";
import { RouterOutlet } from "@angular/router";
import { FooterComponent } from "./footer/footer.component";


@Component({
  selector: 'blog-layout',
  template: `
    <div class="flex min-h-dvh flex-col bg-bg-primary">
      <blog-header />
      <main class="flex min-h-0 flex-1 flex-col">
        <router-outlet />
      </main>
      <blog-footer />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [HeaderComponent, RouterOutlet, FooterComponent],
})
export class LayoutCoMponent {

}