import Layout from '@/app/models/cms/layout.model';
import NavigationItem from '@/app/models/cms/navigation-item.model';
import Navigation from '@/app/models/cms/navigation.model';
import PageItem from '@/app/models/cms/page/page-item.model';
import PageSection from '@/app/models/cms/page/page-section.model';
import Page from '@/app/models/cms/page/page.model';
import Template from '@/app/models/cms/template.model';
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class PageService {
  async createPage(data: Partial<Page>): Promise<Page> {
    return Page.create(data as any);
  }

  async updatePage(id: number, data: Partial<Page>): Promise<Page> {
    const page = await Page.findByPk(id);
    if (!page) throw new NotFoundException('Page not found');
    await page.update(data);
    return page;
  }

  async deletePage(id: number): Promise<void> {
    const page = await Page.findByPk(id);
    if (!page) throw new NotFoundException('Page not found');
    await page.destroy();
  }

  async getPageById(id: number, includeTree = true): Promise<Page> {
    const page = await Page.findByPk(id, {
      include: includeTree
        ? [
          {
            model: PageSection,
            include: [
              {
                model: PageItem,
                include: [
                  { model: Template }
                ],
                order: [['position', 'ASC']],
              },
            ],
            order: [['order_index', 'ASC']],
          },
        ]
        : [],
    });
    if (!page) throw new NotFoundException('Page not found');
    return page;
  }

  async getPages(status?: string, layout_id?: number): Promise<Page[]> {
    const where: any = {};
    if (status) where.status = status;
    if (layout_id) where.layout_id = layout_id;
    return Page.findAll({ where });
  }

  async publishPage(id: number): Promise<Page> {
    return this.updatePage(id, { status: 'published' });
  }

  async unpublishPage(id: number): Promise<Page> {
    return this.updatePage(id, { status: 'draft' });
  }

  async reorderSections(page_id: number, section_order_array: number[]): Promise<void> {
    for (let index = 0; index < section_order_array.length; index++) {
      const section = await PageSection.findByPk(section_order_array[index]);
      if (section && section.page_id === page_id) {
        await section.update({ order_index: index + 1 });
      }
    }
  }

  async reorderItems(section_id: number, item_order_array: number[]): Promise<void> {
    for (let index = 0; index < item_order_array.length; index++) {
      const item = await PageItem.findByPk(item_order_array[index]);
      if (item && item.section_id === section_id) {
        await item.update({ position: index + 1 });
      }
    }
  }

  async getPageBySlug(slug: string): Promise<Page> {
    const page = await Page.findOne({
      where: { slug },
      include: [
        {
          model: PageSection,
          include: [
            {
              model: PageItem,
              include: [Template],
              order: [['position', 'ASC']],
            },
          ],
          order: [['order_index', 'ASC']],
        },
        {
          model: Layout,
          include: [
            {
              model: Navigation,
              include: [NavigationItem]
            }
          ]
        },
      ],
    });

    if (!page) {
      throw new NotFoundException('Page not found');
    }

    return page;
  }
}