import { Component } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { MusicWidgetComponent } from "./music/music.component";


@Component({
  imports: [TranslocoPipe, MusicWidgetComponent],
  selector: "blog-aside",
  templateUrl: "./aside.component.html"
})
export class AsideComponent {
}