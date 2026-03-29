import { Controller, Post, Put, Delete, Get, Param, Body, ParseIntPipe, Query } from '@nestjs/common';
import { PageSectionService } from './service';
import { CreateSectionDto, UpdateGridSettingsDto, UpdateSectionDto } from './dto';
import PageSection from '@/app/models/cms/page/page-section.model';


@Controller()
export class PageSectionController {
  constructor(private readonly sectionService: PageSectionService) {}

  @Post(':page_id')
  async create(
    @Param('page_id', ParseIntPipe) page_id: number,
    @Body() body: CreateSectionDto,
  ): Promise<PageSection> {
    return this.sectionService.createSection(page_id, body);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateSectionDto,
  ): Promise<PageSection> {
    return this.sectionService.updateSection(id, body);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.sectionService.deleteSection(id);
    return { message: 'Section deleted successfully' };
  }

  @Get('page/:page_id')
  async getByPage(@Param('page_id', ParseIntPipe) page_id: number): Promise<PageSection[]> {
    return this.sectionService.getSectionsByPage(page_id);
  }

  @Put(':id/grid')
  async updateGrid(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateGridSettingsDto,
  ): Promise<PageSection> {
    return this.sectionService.updateGridSettings(id, body.grid_settings);
  }
}