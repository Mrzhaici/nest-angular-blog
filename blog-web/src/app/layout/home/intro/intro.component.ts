import { Component } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";


@Component({
  selector: 'blog-home-intro',
  templateUrl: './intro.component.html',
  imports: [TranslocoPipe]
})
export class HomeIntroComponent {
stack = ['Angular', 'TypeScript', 'Nest.js', '性能优化'];

}