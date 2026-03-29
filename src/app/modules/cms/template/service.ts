import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTemplateDto, UpdateTemplateDto } from './dto';
import Template from '@/app/models/cms/template.model';

@Injectable()
export class TemplatesService {
    async create(createTemplateDto: CreateTemplateDto): Promise<Template> {
        return await Template.create(createTemplateDto);
    }

    async findAll(): Promise<Template[]> {
        return await Template.findAll();
    }

    async findOne(id: number): Promise<Template> {
        const template = await Template.findByPk(id);
        if (!template) throw new NotFoundException(`Template #${id} not found`);
        return template;
    }

    async update(id: number, updateDto: UpdateTemplateDto): Promise<Template> {
        const template = await this.findOne(id);
        return await template.update(updateDto);
    }

    async remove(id: number): Promise<void> {
        const template = await this.findOne(id);
        await template.destroy();
    }

    async findByContentType(content_type_id: number): Promise<Template[]> {
        return await Template.findAll({ where: { content_type_id } });
    }

    async renderTemplate(
        template_id: number,
        content_data: object,
        overrides: object = {},
    ): Promise<object> {
        const template = await Template.findByPk(template_id);
        if (!template) throw new NotFoundException('Template not found');

        // Merge template default settings + content data + overrides
        return {
            ...content_data,
            ...template.default_settings,
            ...overrides,
        };
    }
}