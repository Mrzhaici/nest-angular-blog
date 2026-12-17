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

  public navIsctivatedName: WritableSignal<string> = signal(this.navList[0]?.navRoute);

  private router = inject(Router)

  constructor() {
    const path: string = this.router.url.replace(/^\//, '');
    this.navIsctivatedName.set(path);
  }

  public navOnClick(navRoute: string): void {
    if (this.navIsctivatedName() === navRoute || navRoute === this.navList.at(-1)?.navRoute) {
      return
    }
    this.navIsctivatedName.set(navRoute);
    this.router.navigate([navRoute]);
  }

  

  menuOpen = signal(false);
  isDark = signal(false);


  toggleMenu() {
    this.menuOpen.update((v) => !v);
  }

  closeMenu() {
    this.menuOpen.set(false);
  }

  toggleTheme() {
    this.isDark.update((v) => !v);
    document.documentElement.classList.toggle('dark', this.isDark());
  }


}