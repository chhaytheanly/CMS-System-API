import { Controller, Post, Put, Delete, Get, Param, Body, ParseIntPipe } from '@nestjs/common';
import { NavigationItemService } from './service';
import { CreateNavigationItemDto, ReorderNavigationItemsDto, UpdateNavigationItemDto } from './dto';
import NavigationItem from '@/app/models/cms/navigation-item.model';

@Controller()
export class NavigationItemController {
  constructor(private readonly itemService: NavigationItemService) {}

  @Post()
  async create(@Body() body: CreateNavigationItemDto): Promise<NavigationItem> {
    return this.itemService.createNavigationItem(body);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateNavigationItemDto,
  ): Promise<NavigationItem> {
    return this.itemService.updateNavigationItem(id, body);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.itemService.deleteNavigationItem(id);
    return { message: 'Navigation item deleted successfully' };
  }

  @Get('tree/:navigation_id')
  async getTree(@Param('navigation_id', ParseIntPipe) navigation_id: number) {
    return this.itemService.getNavigationItemsTree(navigation_id);
  }

  @Put('reorder/:parent_id')
  async reorder(
    @Param('parent_id', ParseIntPipe) parent_id: number,
    @Body() body: ReorderNavigationItemsDto,
  ) {
    await this.itemService.reorderNavigationItems(parent_id === 0 ? null : parent_id, body.order_array);
    return { message: 'Navigation items reordered successfully' };
  }
}