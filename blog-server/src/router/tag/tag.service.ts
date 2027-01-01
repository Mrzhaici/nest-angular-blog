import { Tag } from "@constant/tag.constant.js";
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { from, Observable, tap } from "rxjs";
import { Repository } from "typeorm";


@Injectable()
export class TagService {

  constructor(
    @InjectRepository(Tag)
    private tagRepository: Repository<Tag>,
  ) { }


  findManyByTag(): Observable<Tag[]> {
    return from(
      this.tagRepository.createQueryBuilder('Tag')
      .getMany()
    ).pipe(
      tap(_tags => {
        // console.log('tag:' ,_tags);
      })
    )
  }

}