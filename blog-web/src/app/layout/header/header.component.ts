import { Component, computed, inject, OnInit, signal, Signal, WritableSignal } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { navListObj, NavListType } from "./header.constant";
import { Router } from "@angular/router";

@Component({
  selector: 'blog-header',
  templateUrl: './header.component.html',
  imports: [TranslocoPipe]
})
export class HeaderComponent {

  public readonly navList: NavListType[] = navListObj;

  public menuOpen: WritableSignal<boolean> = signal(false);

  private router = inject(Router)

  constructor() {
    const routePath: string = this.router.url.replace(/^\//, '');
    this.navRouteActive(routePath);
  }
  
  private navRouteActive(routePath: string) {
    this.navList.forEach(item => {
      if(item.navRoute === routePath) {
        item.active = true;
      }else {
        item.active = false;
      }
    })
  }
  
  public navOnClick(navRoute: string): void {
    this.navRouteActive(navRoute);
    this.router.navigate([navRoute]);
    if(this.menuOpen()) {
      this.menuOpen.set(false);
    }
  }

  toggleMenu() {
    this.menuOpen.update((v) => !v);
  }

}