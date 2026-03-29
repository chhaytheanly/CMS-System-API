import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Put,
  Delete,
  ParseIntPipe,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { ContentTypeService } from './service';
import { ContentTypeDTO, UpdateContentTypeDTO } from './dto';
import ContentType from '@/app/models/cms/content/content-type.model';
import { UserDecorator } from '@/app/common/decorators/user.decorator';

@Controller()
export class ContentTypeController {
  constructor(private readonly contentTypeService: ContentTypeService) { }

  @Post()
  async create(
    @Body() dto: ContentTypeDTO,
    @UserDecorator('id') user_id: number,
  ): Promise<ContentType> {
    return await this.contentTypeService.create(dto, user_id);
  }

  @Get()
  async findAll(): Promise<ContentType[]> {
    return await this.contentTypeService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<ContentType> {
    return await this.contentTypeService.findOne(id);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateContentTypeDTO,
    @UserDecorator('id') user_id: number,
  ): Promise<ContentType> {
    console.log(`[UPDATE] Updating ID ${id} with:`, dto);
    const result = await this.contentTypeService.update(id, dto, user_id);
    console.log(`[UPDATE] Success:`, result);
    return result;
  }

  @Delete(':id')
  async delete(
    @Param('id', ParseIntPipe) id: number,
    @UserDecorator('id') user_id: number,
  ): Promise<{ message: string }> {
    return await this.contentTypeService.delete(id, user_id);
  }
}