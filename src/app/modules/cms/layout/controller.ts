import {
  Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe, Query,
} from '@nestjs/common';
import { LayoutService } from './service';
import { CreateLayoutDto, UpdateLayoutDto } from './dto';
import Layout from '@/app/models/cms/layout.model';

@Controller()
export class LayoutController {
  constructor(private readonly layoutService: LayoutService) {}

  @Post()
  async create(@Body() body: CreateLayoutDto): Promise<Layout> {
    return this.layoutService.createLayout(body);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateLayoutDto,
  ): Promise<Layout> {
    return this.layoutService.updateLayout(id, body);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.layoutService.deleteLayout(id);
    return { message: 'Layout deleted successfully' };
  }

  @Get(':id')
  async getById(
    @Param('id', ParseIntPipe) id: number,
    @Query('includePages') includePages = 'true',
  ): Promise<Layout> {
    return this.layoutService.getLayoutById(id, includePages === 'true');
  }

  @Get()
  async getAll(): Promise<Layout[]> {
    return this.layoutService.getLayouts();
  }
}