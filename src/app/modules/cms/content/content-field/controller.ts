import { Controller, Get, Post, Put, Delete, Body, Param, Query } from '@nestjs/common';
import { ContentFieldService } from './service';
import { ContentFieldDTO, UpdateContentFieldDTO } from './dto';
import { UserDecorator } from '@/app/common/decorators/user.decorator';

@Controller('')
export class ContentFieldController {
  constructor(private readonly contentFieldService: ContentFieldService) { }

  @Post()
  create(@Body() contentFieldDTO: ContentFieldDTO, @UserDecorator('id') user_id: number) {
    return this.contentFieldService.create(contentFieldDTO, user_id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() contentFieldDTO: UpdateContentFieldDTO, @UserDecorator('id') user_id: number) {
    return this.contentFieldService.update(Number(id), contentFieldDTO, user_id);
  }

  @Delete(':id')
  delete(@Param('id') id: string, @UserDecorator('id') user_id: number) {
    return this.contentFieldService.delete(Number(id), user_id);
  }

  @Get()
  findAll() {
    return this.contentFieldService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.contentFieldService.findOne(Number(id));
  }

  @Get('content-type/:contentTypeId')
  findByContentType(@Param('contentTypeId') contentTypeId: string) {
    return this.contentFieldService.findByContentType(Number(contentTypeId));
  }
}