import { CreateTagDto, TagResponseDto } from "@constant/tag.constant.js";
import { Public } from "@nestjs/authentication";
import { Body, Controller, Get, Post, UseGuards } from "@nestjs/common";
import { Observable } from "rxjs";
import { TagService } from "./tag.service.js";
import { Roles, RolesGuard } from "@common/roles.guard.js";
import { UserRole } from "@constant/common.constant.js";


@Controller('tag')
export class TagController {

  constructor(
    private readonly tagService: TagService
  ) { }

  @Public()
  @Get()
  findAllTag(): Observable<TagResponseDto[]> {
    return this.tagService.findAllTag()
  }

  @Post()
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  createTag(@Body() body: CreateTagDto): Observable<TagResponseDto | null> {
    return this.tagService.createTag(body);
  }
}