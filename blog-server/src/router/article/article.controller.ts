import { Body, Controller, Get } from "@nestjs/common";


@Controller('article')
export class ArticleController {


  @Get()
  findManyByArticle(@Body() Body: any) {
    return '我的文章'
  }
}