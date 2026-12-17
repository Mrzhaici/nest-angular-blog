import { Component } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";



@Component({
  imports: [TranslocoPipe],
  selector: "blog-home",
  templateUrl: './home.component.html'
})
export class HomeComponent {

}