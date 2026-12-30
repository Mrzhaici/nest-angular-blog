import { Component, computed, inject, OnInit, signal, Signal, WritableSignal, ChangeDetectionStrategy } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { navListObj, NavListType } from "./header.constant";
import { Router, RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'blog-header',
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [TranslocoPipe, RouterLink, RouterLinkActive]
})
export class HeaderComponent {

  public readonly navList: NavListType[] = navListObj;

  public menuOpen: WritableSignal<boolean> = signal(false);

  constructor(
    private readonly router: Router
  ) {}

  /**
   * 导航路由
   * @param navRoute 
   */
  public navOnClick(navRoute: string): void {
    this.router.navigate([navRoute]);
    if(this.menuOpen()) {
      this.menuOpen.set(false);
    }
  }

  toggleMenu() {
    this.menuOpen.update((v) => !v);
  }

}