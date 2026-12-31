import { Component } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";


@Component({
  imports: [TranslocoPipe],
  selector: "blog-aside",
  templateUrl: "./aside.component.html"
})
export class AsideComponent {
}