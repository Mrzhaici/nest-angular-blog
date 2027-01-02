import { Component } from "@angular/core";
import { NavGroup, navListGroup } from "./aside.constant";
import { TranslocoPipe } from "@jsverse/transloco";
import { RouterLink, RouterLinkActive } from "@angular/router";


@Component({
  selector: "blog-manage-aside",
  templateUrl: "./aside.component.html",
  imports: [
    TranslocoPipe,
    RouterLink,
    RouterLinkActive
  ]
})
export class AsideComponent {

  public readonly menageNavList: NavGroup[] = navListGroup;

}