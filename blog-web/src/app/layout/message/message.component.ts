import { Component } from "@angular/core";
import { DevelopingComponent } from "../../developing/developing.component";


@Component({
  selector: 'blog-message',
  template: '<blog-developing content="留言"></blog-developing>',
  imports: [DevelopingComponent]
})
export class MessageComponent {

}