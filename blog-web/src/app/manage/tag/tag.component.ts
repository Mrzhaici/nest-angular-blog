import { Component, OnInit, signal, WritableSignal } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { TagEditComponent } from "./tag-edit/tag.edit.component";
import { TagApiClientService } from "@core/api/tag.api.service";
import { TagResponseDto } from "@constant/tag.constant";
import { tap } from "rxjs";


@Component({
  selector: "blog-manage-tag",
  templateUrl: "./tag.component.html",
  imports: [
    TranslocoPipe,
    TagEditComponent
  ]
})
export class TagComponent implements OnInit {

  public tagList: WritableSignal<TagResponseDto[] | null> = signal<TagResponseDto[] | null>(null);

  constructor(
    private tagApiClientService: TagApiClientService
  ) {
  }

  ngOnInit(): void {
    this.tagApiClientService.findAllTag()
      .pipe(
        tap((_tagList: TagResponseDto[]) => {
          if (_tagList) {
            console.log('_tagList:', _tagList);
            this.tagList.set(_tagList);
          }
        })
      ).subscribe();

  }


}