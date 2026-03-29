import { Controller, Get, Post, Body, Param, Patch, Delete, ParseIntPipe } from '@nestjs/common';
import { CreateTemplateDto, UpdateTemplateDto } from './dto';
import { TemplatesService } from './service';
import Template from '@/app/models/cms/template.model';


@Controller()
export class TemplatesController {
  constructor(private readonly templateService: TemplatesService) { }

  @Post()
  create(@Body() createDto: CreateTemplateDto): Promise<Template> {
    return this.templateService.create(createDto);
  }

  @Get()
  findAll(): Promise<Template[]> {
    return this.templateService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Template> {
    return this.templateService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateTemplateDto
  ): Promise<Template> {
    return this.templateService.update(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.templateService.remove(id);
  }

  @Get('by-content/:contentTypeId')
  findByContentType(@Param('contentTypeId', ParseIntPipe) contentTypeId: number): Promise<Template[]> {
    return this.templateService.findByContentType(contentTypeId);
  }

  @Post(':id/render')
  async render(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { content_data: object; overrides?: object },
  ): Promise<object> {
    const { content_data, overrides } = body;
    return this.templateService.renderTemplate(id, content_data, overrides || {});
  }
}