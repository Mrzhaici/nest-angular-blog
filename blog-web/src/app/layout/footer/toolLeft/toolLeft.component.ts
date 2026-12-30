import { Component, ChangeDetectionStrategy } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { BlogrollNavList, ToolNav, ToolStudyNavList } from "./toolLeft.constant";


@Component({
  selector: 'blog-tool-left',
  templateUrl: './toolLeft.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [TranslocoPipe]
})
export class ToolLeftComponent {

  public readonly toolStudyNavList: ToolNav[] = ToolStudyNavList;
  
  public readonly blogrollNavList: ToolNav[] = BlogrollNavList;
  
}