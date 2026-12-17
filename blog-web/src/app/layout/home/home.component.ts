import { Component } from "@angular/core";
import { AsideComponent } from "./aside/aside.component";
import { HomeIntroComponent } from "./intro/intro.component";



@Component({
  imports: [AsideComponent, HomeIntroComponent],
  selector: "blog-home",
  templateUrl: './home.component.html'
})
export class HomeComponent {

}