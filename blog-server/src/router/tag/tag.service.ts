import { CreateTagDto, Tag, TagResponseDto } from "@constant/tag.constant.js";
import { ConflictException, Injectable, InternalServerErrorException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { catchError, from, Observable, switchMap, throwError } from "rxjs";
import { Repository } from "typeorm";


export const MAX_TAG_COUNT = 50;

@Injectable()
export class TagService {

  constructor(
    @InjectRepository(Tag)
    private tagRepository: Repository<Tag>,
  ) { }


  findAllTag(): Observable<TagResponseDto[]> {
    return from(
      this.tagRepository.find({
        order: {
          createDate: 'DESC',
        },
      })
    );

  }

  createTag(tagDto: CreateTagDto): Observable<TagResponseDto> {
    const tag = this.tagRepository.create({
      name: tagDto.name,
      color: tagDto.color ?? '#cf2222',
      description: tagDto.description ?? null,
    });
    return from(this.tagRepository.count())
      .pipe(
        switchMap((_count: number) => {
          if (_count >= MAX_TAG_COUNT) {
            throw new ConflictException(
              `标签数量已达上限，最多只能创建 ${MAX_TAG_COUNT} 个`,
            );
          }
          return from(this.tagRepository.save(tag))
            .pipe(
              catchError((error) => {
                return throwError(
                  () =>
                    error instanceof Error
                      ? error
                      : new InternalServerErrorException('添加失败，请稍后重试'),
                );
              })
            )
        })
      )
  }


  // tagToResponseDto(tag:Tag):Observable<TagResponseDto> {

  // }


}