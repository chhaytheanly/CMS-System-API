import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { ContentFieldDTO, UpdateContentFieldDTO } from './dto';
import ContentField from '@/app/models/cms/content/content-field.model';
import ContentType from '@/app/models/cms/content/content-type.model';
import FieldType from '@/app/models/cms/content/field-type.model';
import { Sequelize } from 'sequelize';
import sequelizeConfig from '@/config/sequelize.config';

@Injectable()
export class ContentFieldService {
  private readonly sequelize: Sequelize;

  constructor() {
    this.sequelize = new Sequelize(sequelizeConfig);
  }

  private getSchema(user_id: number) {
    return `cms_user_id_${user_id}`;
  }

  private async getTableName(user_id: number, contentType: ContentType) {
    return `"${this.getSchema(user_id)}"."${contentType.table_name}"`;
  }

  private async getFieldType(field_type_id: number): Promise<string> {
    const fieldType = await FieldType.findByPk(field_type_id);
    if (!fieldType) throw new NotFoundException(`FieldType ${field_type_id} not found`);
    return fieldType.db_type || 'VARCHAR(255)';
  }

  private async ensureTableExists(user_id: number, contentType: ContentType) {
    const schema = this.getSchema(user_id);
    await this.sequelize.query(`CREATE SCHEMA IF NOT EXISTS "${schema}"`);
    const tableExists = await this.sequelize.query(
      `SELECT 1 FROM information_schema.tables WHERE table_schema = :schema AND table_name = :table`,
      { replacements: { schema, table: contentType.table_name } }
    );
    if (!tableExists[0].length) {
      await this.sequelize.query(
        `CREATE TABLE "${schema}"."${contentType.table_name}" (
          id BIGSERIAL PRIMARY KEY,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`
      );
    }
  }

  private async executeAlterTable(sql: string) {
    try {
      await this.sequelize.query(sql);
    } catch (err: any) {
      throw new BadRequestException(err.message);
    }
  }

  async findAll(): Promise<ContentField[]> {
    return ContentField.findAll();
  }

  async findOne(id: number): Promise<ContentField> {
    const contentField = await ContentField.findByPk(id);
    if (!contentField) throw new NotFoundException('ContentField not found');
    return contentField;
  }

  async findByContentType(contentTypeId: number): Promise<ContentField[]> {
    return ContentField.findAll({
      where: { content_type_id: contentTypeId },
      order: [['id', 'ASC']],
    });
  }

  async create(dto: ContentFieldDTO, user_id: number): Promise<ContentField> {
    const contentType = await ContentType.findByPk(dto.content_type_id);
    if (!contentType) throw new NotFoundException('ContentType not found');

    await this.ensureTableExists(user_id, contentType);

    const fieldType = await this.getFieldType(dto.field_type_id);
    const contentField = await ContentField.create(dto);

    const tableName = await this.getTableName(user_id, contentType);
    await this.executeAlterTable(`ALTER TABLE ${tableName} ADD COLUMN "${dto.name}" ${fieldType}`);

    return contentField;
  }

  async update(id: number, dto: UpdateContentFieldDTO, user_id: number): Promise<ContentField> {
    const contentField = await ContentField.findByPk(id);
    if (!contentField) throw new NotFoundException('ContentField not found');

    const oldName = contentField.name;
    const contentType = await ContentType.findByPk(dto.content_type_id);
    if (!contentType) throw new NotFoundException('ContentType not found');

    await contentField.update(dto);

    const fieldType = await this.getFieldType(dto.field_type_id);
    const tableName = await this.getTableName(user_id, contentType);

    if (oldName !== dto.name) {
      await this.executeAlterTable(`ALTER TABLE ${tableName} RENAME COLUMN "${oldName}" TO "${dto.name}"`);
    }

    await this.executeAlterTable(`ALTER TABLE ${tableName} ALTER COLUMN "${dto.name}" TYPE ${fieldType}`);

    if (dto.is_required) {
      await this.executeAlterTable(`ALTER TABLE ${tableName} ALTER COLUMN "${dto.name}" SET NOT NULL`);
    } else {
      await this.executeAlterTable(`ALTER TABLE ${tableName} ALTER COLUMN "${dto.name}" DROP NOT NULL`);
    }

    if (dto.default_value !== undefined && dto.default_value !== null) {
      const defVal = this.formatDefaultValue(dto.default_value, fieldType);
      await this.executeAlterTable(`ALTER TABLE ${tableName} ALTER COLUMN "${dto.name}" SET DEFAULT ${defVal}`);
    } else {
      await this.executeAlterTable(`ALTER TABLE ${tableName} ALTER COLUMN "${dto.name}" DROP DEFAULT`);
    }

    return contentField;
  }

  async delete(id: number, user_id: number): Promise<{ message: string }> {
    const contentField = await ContentField.findByPk(id);
    if (!contentField) throw new NotFoundException('ContentField not found');

    const contentType = await ContentType.findByPk(contentField.content_type_id);
    if (!contentType) throw new NotFoundException('ContentType not found');

    const tableName = await this.getTableName(user_id, contentType);
    await this.executeAlterTable(`ALTER TABLE ${tableName} DROP COLUMN IF EXISTS "${contentField.name}"`);
    await contentField.destroy();
    return { message: "Content Field is deleted successfully." }
  }

  private formatDefaultValue(value: any, fieldType: string) {
    if (/int|numeric|decimal/i.test(fieldType)) return value;
    if (/boolean/i.test(fieldType)) return value ? 'TRUE' : 'FALSE';
    return `'${value.toString().replace(/'/g, "''")}'`;
  }
}