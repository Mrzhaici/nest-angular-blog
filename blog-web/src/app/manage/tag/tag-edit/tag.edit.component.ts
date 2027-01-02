import { Component } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";


@Component({
  selector: "blog-manage-tag-edit",
  templateUrl: "./tag.edit.component.html",
  imports: [
    TranslocoPipe
  ]
})
export class TagEditComponent {

  public readonly colors = [
    { name: 'blue', value: '#2f6bff' },
    { name: 'green', value: '#16a34a' },
    { name: 'amber', value: '#d97706' },
    { name: 'red', value: '#e5484d' },
    { name: 'purple', value: '#7c5cf0' },
    { name: 'cyan', value: '#0ea5c4' },
  ];

}