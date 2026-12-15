import { Component, inject, OnInit } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { navListObj, NavListType } from "./header.constant";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: 'blog-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
  imports: [TranslocoPipe]
})
export class HeaderComponent implements OnInit{

  public readonly navList: NavListType[] = navListObj;

  private activatedRoute = inject(ActivatedRoute);

  constructor() {

  }

  ngOnInit(): void {
  }

  public navOnClick() {

  }

}