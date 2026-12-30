import { Component, ChangeDetectionStrategy } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
// import { MusicWidgetComponent } from "./music/music.component";


@Component({
  imports: [TranslocoPipe],
  selector: "blog-aside",
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: "./aside.component.html"
})
export class AsideComponent {
}