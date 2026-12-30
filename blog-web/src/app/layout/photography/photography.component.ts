import { Component } from "@angular/core";
import { DevelopingComponent } from "../../developing/developing.component";


@Component({
  selector: 'blog-photography',
  template: '<blog-developing content="摄影"></blog-developing>',
  imports: [DevelopingComponent]
})
export class PhotographyComponent {

}