import { Controller, Post, Body, Get, Param, Put, Delete } from '@nestjs/common';
import { FieldTypeService } from './service';
import FieldType from '@/app/models/cms/content/field-type.model';
import { FieldTypeDTO, UpdateFieldTypeDTO } from './dto';

@Controller()
export class FieldTypeController {
    constructor(private readonly fieldTypeService: FieldTypeService) { }

    @Post()
    async create(@Body() fieldTypeDTO: FieldTypeDTO): Promise<FieldType> {
        return this.fieldTypeService.create(fieldTypeDTO);
    }

    @Get()
    async findAll(): Promise<FieldType[]> {
        return this.fieldTypeService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id: number): Promise<FieldType> {
        return this.fieldTypeService.findOne(id);
    }

    @Put(':id')
    async update(
        @Param('id') id: number,
        @Body() fieldTypeDTO: UpdateFieldTypeDTO,
    ): Promise<FieldType> {
        return this.fieldTypeService.update(id, fieldTypeDTO);
    }

    @Delete(':id')
    async delete(@Param('id') id: number): Promise<{message: string}> {
        return this.fieldTypeService.delete(id);
    }
}
