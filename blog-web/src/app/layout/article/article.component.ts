import { Component } from "@angular/core";
import { DevelopingComponent } from "../../developing/developing.component";


@Component({
  selector: 'blog-article',
  template: '<blog-developing content="文章"></blog-developing>',
    imports: [DevelopingComponent]
})
export class ArticleComponent {

}