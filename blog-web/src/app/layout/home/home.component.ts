import { Component } from "@angular/core";
import { AsideComponent } from "./aside/aside.component";
import { HomeIntroComponent } from "./intro/intro.component";
import { SectionHeaderComponent } from "./sectionHeader/sectionHeader.component";
import { ArticleCardComponent } from "./articleCard/article-card.component";



@Component({
  imports: [
    AsideComponent, 
    HomeIntroComponent, 
    SectionHeaderComponent,
    ArticleCardComponent
  ],
  selector: "blog-home",
  templateUrl: './home.component.html'
})
export class HomeComponent {

}