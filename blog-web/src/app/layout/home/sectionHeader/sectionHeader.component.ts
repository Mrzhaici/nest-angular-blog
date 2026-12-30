import { Component, inject } from "@angular/core";
import { Router } from "@angular/router";
import { TranslocoPipe } from "@jsverse/transloco";


@Component({
  selector: "blog-section-header",
  templateUrl: "./sectionHeader.component.html",
  imports: [TranslocoPipe]
})
export class SectionHeaderComponent {

  constructor(
    private router: Router
  ){}

  public toArticleRoute() {
    this.router.navigate(['article']);
  }

}