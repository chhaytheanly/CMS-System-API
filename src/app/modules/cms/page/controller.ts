import {
  Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe, Query,
  NotFoundException,
} from '@nestjs/common';
import { CreatePageDto, ReorderItemsDto, ReorderSectionsDto, UpdatePageDto } from './dto';
import { PageService } from './service';
import Page from '@/app/models/cms/page/page.model';

@Controller()
export class PageController {
  constructor(private readonly pageService: PageService) { }

  @Post()
  async create(@Body() body: CreatePageDto): Promise<Page> {
    return this.pageService.createPage(body);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdatePageDto,
  ): Promise<Page> {
    return this.pageService.updatePage(id, body);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.pageService.deletePage(id);
    return { message: 'Page deleted successfully' };
  }

  @Get(':id')
  async getById(
    @Param('id', ParseIntPipe) id: number,
    @Query('includeTree') includeTree = 'true',
  ): Promise<Page> {
    return this.pageService.getPageById(id, includeTree === 'true');
  }

  @Get(':id')
  async getPagesOrBySlug(
    @Query('slug') slug?: string,
    @Query('status') status?: string,
    @Query('layout_id') layout_id?: number,
  ) {
    if (slug) {
      return this.pageService.getPageBySlug(slug);
    }
    return this.pageService.getPages(status, layout_id ? Number(layout_id) : undefined);
  }

  @Put(':id/publish')
  async publish(@Param('id', ParseIntPipe) id: number): Promise<Page> {
    return this.pageService.publishPage(id);
  }

  @Put(':id/unpublish')
  async unpublish(@Param('id', ParseIntPipe) id: number): Promise<Page> {
    return this.pageService.unpublishPage(id);
  }

  @Put(':id/reorder-sections')
  async reorderSections(
    @Param('id', ParseIntPipe) page_id: number,
    @Body() body: ReorderSectionsDto,
  ) {
    await this.pageService.reorderSections(page_id, body.section_order_array);
    return { message: 'Sections reordered successfully' };
  }

  @Put('sections/:id/reorder-items')
  async reorderItems(
    @Param('id', ParseIntPipe) section_id: number,
    @Body() body: ReorderItemsDto,
  ) {
    await this.pageService.reorderItems(section_id, body.item_order_array);
    return { message: 'Items reordered successfully' };
  }
}