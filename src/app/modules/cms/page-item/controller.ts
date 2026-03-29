import { Controller, Post, Put, Delete, Get, Param, Body, ParseIntPipe } from '@nestjs/common';
import { PageItemService } from './service';
import { ApplyOverridesDto, CreatePageItemDto, UpdatePageItemDto, UpdatePositionDto } from './dto';
import PageItem from '@/app/models/cms/page/page-item.model';

@Controller()
export class PageItemController {
  constructor(private readonly itemService: PageItemService) {}

  @Post()
  async create(@Body() body: CreatePageItemDto): Promise<PageItem> {
    return this.itemService.createPageItem(body);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdatePageItemDto,
  ): Promise<PageItem> {
    return this.itemService.updatePageItem(id, body);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.itemService.deletePageItem(id);
    return { message: 'Page item deleted successfully' };
  }

  @Get('section/:section_id')
  async getBySection(@Param('section_id', ParseIntPipe) section_id: number): Promise<PageItem[]> {
    return this.itemService.getPageItemsBySection(section_id);
  }

  @Put(':id/position')
  async updatePosition(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdatePositionDto,
  ): Promise<PageItem> {
    return this.itemService.updateItemPosition(id, body.position, body.coords);
  }

  @Put(':id/overrides')
  async applyOverrides(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: ApplyOverridesDto,
  ): Promise<PageItem> {
    return this.itemService.applyTemplateOverrides(id, body.overrides);
  }
}