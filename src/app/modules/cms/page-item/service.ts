import PageItem from '@/app/models/cms/page/page-item.model';
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class PageItemService {

  async createPageItem(data: Partial<PageItem>): Promise<PageItem> {
    return PageItem.create(data as any);
  }

  async updatePageItem(id: number, data: Partial<PageItem>): Promise<PageItem> {
    const item = await PageItem.findByPk(id);
    if (!item) throw new NotFoundException('Page item not found');
    await item.update(data);
    return item;
  }

  async deletePageItem(id: number): Promise<void> {
    const item = await PageItem.findByPk(id);
    if (!item) throw new NotFoundException('Page item not found');
    await item.destroy();
  }

  async getPageItemsBySection(section_id: number): Promise<PageItem[]> {
    return PageItem.findAll({
      where: { section_id },
      order: [['position', 'ASC']],
    });
  }

  async updateItemPosition(id: number, position: number, coords: Record<string, any>): Promise<PageItem> {
    const item = await PageItem.findByPk(id);
    if (!item) throw new NotFoundException('Page item not found');
    await item.update({ position, coords });
    return item;
  }

  async applyTemplateOverrides(item_id: number, overrides: Record<string, any>): Promise<PageItem> {
    const item = await PageItem.findByPk(item_id);
    if (!item) throw new NotFoundException('Page item not found');
    const settings = { ...item.settings, ...overrides };
    await item.update({ settings });
    return item;
  }
}