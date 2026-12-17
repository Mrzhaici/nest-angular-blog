import { Component } from "@angular/core";
import { HeaderComponent } from "./header/header.component";
import { RouterOutlet } from "@angular/router";
import { FooterComponent } from "./footer/footer.component";


@Component({
  selector: 'blog-layout',
  template: `
    <blog-header />
    <div aria-hidden="true" class="pointer-events-none fixed inset-0 z-0">
      <!-- 右上暖橙 -->
      <div
          class="absolute -top-32 right-[-6%] h-[420px] w-[720px]
          bg-[radial-gradient(closest-side,
          rgba(255,138,101,0.22),
          rgba(255,138,101,0.08)_45%,
          transparent_72%)]"
      ></div>

        <!-- 左上蓝紫 -->
      <div
        class="absolute -top-40 left-[6%] h-[460px] w-[820px]
        bg-[radial-gradient(closest-side,
        rgba(47,107,255,0.20),
        rgba(123,92,255,0.10)_48%,
        transparent_72%)]"
      ></div>
    </div>
    <router-outlet />
    <blog-footer />
  `,
  imports: [HeaderComponent, RouterOutlet, FooterComponent],
})
export class LayoutCoMponent {

}