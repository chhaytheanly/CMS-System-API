import NavigationItem from '@/app/models/cms/navigation-item.model';
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class NavigationItemService {

  async createNavigationItem(data: Partial<NavigationItem>): Promise<NavigationItem> {
    return NavigationItem.create(data as any);
  }

  async updateNavigationItem(id: number, data: Partial<NavigationItem>): Promise<NavigationItem> {
    const item = await NavigationItem.findByPk(id);
    if (!item) throw new NotFoundException('Navigation item not found');
    await item.update(data);
    return item;
  }

  async deleteNavigationItem(id: number): Promise<void> {
    const item = await NavigationItem.findByPk(id);
    if (!item) throw new NotFoundException('Navigation item not found');
    await item.destroy();
  }

  async getNavigationItemsTree(navigation_id: number): Promise<NavigationItem[]> {
    const items = await NavigationItem.findAll({ where: { navigation_id }, order: [['order_index', 'ASC']] });
    const map = new Map<number, NavigationItem & { children: NavigationItem[] }>();
    const roots: (NavigationItem & { children: NavigationItem[] })[] = [];

    items.forEach(item => {
      (item as any).children = [];
      map.set(item.id, item as any);
    });

    items.forEach(item => {
      const parent = item.parent_id ? map.get(item.parent_id) : null;
      if (parent) {
        (parent as any).children.push(item as any);
      } else {
        roots.push(item as any);
      }
    });

    return roots;
  }

  async reorderNavigationItems(parent_id: number | null, order_array: number[]): Promise<void> {
    for (let i = 0; i < order_array.length; i++) {
      const item = await NavigationItem.findByPk(order_array[i]);
      if (!item) continue;
      await item.update({ parent_id, order_index: i + 1 });
    }
  }
}