import { Component } from "@angular/core";
import { ToolLeftComponent } from "./toolLeft/toolLeft.component";


@Component({
  selector: 'blog-footer',
  templateUrl: './footer.component.html',
  imports: [ToolLeftComponent]
})
export class FooterComponent {
  
}