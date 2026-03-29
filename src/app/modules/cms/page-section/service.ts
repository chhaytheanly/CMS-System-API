import PageSection from '@/app/models/cms/page/page-section.model';
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class PageSectionService {

  async createSection(page_id: number, data: Partial<PageSection>): Promise<PageSection> {
    return PageSection.create({ ...data, page_id });
  }

  async updateSection(id: number, data: Partial<PageSection>): Promise<PageSection> {
    const section = await PageSection.findByPk(id);
    if (!section) throw new NotFoundException('Section not found');
    await section.update(data);
    return section;
  }

  async deleteSection(id: number): Promise<void> {
    const section = await PageSection.findByPk(id);
    if (!section) throw new NotFoundException('Section not found');
    await section.destroy();
  }

  async getSectionsByPage(page_id: number): Promise<PageSection[]> {
    return PageSection.findAll({ where: { page_id }, order: [['order_index', 'ASC']] });
  }

  async updateGridSettings(section_id: number, grid_settings: Record<string, any>): Promise<PageSection> {
    const section = await PageSection.findByPk(section_id);
    if (!section) throw new NotFoundException('Section not found');
    await section.update({ grid_settings });
    return section;
  }
}