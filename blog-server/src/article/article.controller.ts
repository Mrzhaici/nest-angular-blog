import { Controller, Get } from "@nestjs/common";


@Controller('article')
export class ArticleController {


  @Get()
  findbyArticle() {
    return '我的文章'
  }
}