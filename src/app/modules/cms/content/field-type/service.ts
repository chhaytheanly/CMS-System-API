import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { FieldTypeDTO, UpdateFieldTypeDTO } from './dto';
import FieldType from '@/app/models/cms/content/field-type.model';
import { sequelizeValidDbTypes } from '@/app/shared/enums/sequelize-data-type.enum';

@Injectable()
export class FieldTypeService {

    private readonly validDbTypes = sequelizeValidDbTypes;

    // Method to validate db_type against the valid list
    private isValidDbType(dbType: string): boolean {
        return this.validDbTypes.includes(dbType.toUpperCase());
    }

    // Create FieldType
    async create(fieldTypeDTO: FieldTypeDTO): Promise<FieldType> {
        // Validate db_type
        if (fieldTypeDTO.db_type && !this.isValidDbType(fieldTypeDTO.db_type)) {
            throw new BadRequestException(`Invalid db_type: ${fieldTypeDTO.db_type}. Allowed types are: ${this.validDbTypes.join(', ')}`);
        }

        // Sanitize and validate the incoming data (you can use a library like validator or implement custom sanitization here)
        const sanitizedData = this.sanitizeInput(fieldTypeDTO);
        return await FieldType.create(sanitizedData);
    }

    // Update FieldType
    async update(id: number, fieldTypeDTO: UpdateFieldTypeDTO): Promise<FieldType> {
        // Validate db_type
        if (fieldTypeDTO.db_type && !this.isValidDbType(fieldTypeDTO.db_type)) {
            throw new BadRequestException(`Invalid db_type: ${fieldTypeDTO.db_type}. Allowed types are: ${this.validDbTypes.join(', ')}`);
        }

        // Sanitize and validate the incoming data
        const sanitizedData = this.sanitizeInput(fieldTypeDTO);

        if (Object.keys(sanitizedData).length === 0) {
            throw new BadRequestException('No fields provided for update');
        }

        const fieldType = await FieldType.findByPk(id);
        if (!fieldType) {
            throw new NotFoundException('FieldType not found');
        }

        try {
            return await fieldType.update(sanitizedData);
        } catch (error) {
            throw new BadRequestException('Error updating FieldType');
        }
    }

    // Delete FieldType
    async delete(id: number): Promise<{message: string}> {
        const fieldType = await FieldType.findByPk(id);
        if (!fieldType) {
            throw new NotFoundException('FieldType not found');
        }

        try {
            await fieldType.destroy();
            return { message: "FieldType is deleted successfully." }
        } catch (error) {
            throw new BadRequestException('Error deleting FieldType');
        }
    }

    // Find all FieldTypes
    async findAll(): Promise<FieldType[]> {
        try {
            return await FieldType.findAll();
        } catch (error) {
            throw new BadRequestException('Error fetching FieldTypes');
        }
    }

    // Find one FieldType by ID
    async findOne(id: number): Promise<FieldType> {
        const fieldType = await FieldType.findByPk(id);
        if (!fieldType) {
            throw new NotFoundException('FieldType not found');
        }
        return fieldType;
    }

    // Simple Input Sanitization (you can extend this for more complex sanitization needs)
    private sanitizeInput(fieldTypeDTO: FieldTypeDTO | UpdateFieldTypeDTO): FieldTypeDTO | UpdateFieldTypeDTO {
        if (fieldTypeDTO.name !== undefined) {
            // Sanitize each field here as needed (this can include trimming, escaping special characters, etc.)
            fieldTypeDTO.name = fieldTypeDTO.name.trim();
        }
        // Add more sanitization as needed
        return fieldTypeDTO;
    }
}
