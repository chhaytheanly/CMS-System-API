import Layout from '@/app/models/cms/layout.model';
import Page from '@/app/models/cms/page/page.model';
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class LayoutService {
  async createLayout(data: Partial<Layout>): Promise<Layout> {
    return Layout.create(data as any);
  }

  async updateLayout(id: number, data: Partial<Layout>): Promise<Layout> {
    const layout = await Layout.findByPk(id);
    if (!layout) throw new NotFoundException('Layout not found');
    await layout.update(data);
    return layout;
  }

  async deleteLayout(id: number): Promise<void> {
    const layout = await Layout.findByPk(id);
    if (!layout) throw new NotFoundException('Layout not found');
    await layout.destroy();
  }

  async getLayoutById(id: number, includePages = true): Promise<Layout> {
    const layout = await Layout.findByPk(id, {
      include: includePages ? [Page] : [],
    });
    if (!layout) throw new NotFoundException('Layout not found');
    return layout;
  }

  async getLayouts(): Promise<Layout[]> {
    return Layout.findAll();
  }
}