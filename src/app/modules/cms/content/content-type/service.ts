import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { ContentTypeDTO, UpdateContentTypeDTO } from './dto';
import { Sequelize, DataTypes } from 'sequelize';
import sequelizeConfig from '@/config/sequelize.config';
import ContentType from '@/app/models/cms/content/content-type.model';
import ContentField from '@/app/models/cms/content/content-field.model';
import FieldType from '@/app/models/cms/content/field-type.model';

@Injectable()
export class ContentTypeService {
  private readonly sequelize: Sequelize;

  constructor() {
    this.sequelize = new Sequelize(sequelizeConfig);
  }

  private getSchema(user_id: number) {
    return `cms_user_id_${user_id}`;
  }

  private getTableDefinition() {
    return {
      id: { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true, allowNull: false },
      slug: { type: DataTypes.STRING, allowNull: false, unique: true },
      created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
      updated_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    };
  }

  private async ensureSchemaExists(schema: string) {
    await this.sequelize.query(`CREATE SCHEMA IF NOT EXISTS "${schema}"`);
  }

  private async tableExists(schema: string, tableName: string) {
    const [results] = await this.sequelize.query(
      `SELECT 1 FROM information_schema.tables WHERE table_schema = :schema AND table_name = :tableName`,
      { replacements: { schema, tableName } },
    );
    return Array.isArray(results) && results.length > 0;
  }

  private async defineAndSyncTable(schema: string, tableName: string) {
    const model = this.sequelize.define(tableName, this.getTableDefinition(), {
      tableName,
      schema,
      timestamps: false,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    });
    await model.sync({ force: false });
    console.log(`Table ${schema}.${tableName} created.`);
  }

  private async executeQuery(query: string) {
    try {
      await this.sequelize.query(query);
    } catch (error: any) {
      throw new BadRequestException(error.message);
    }
  }

  private async renameDynamicTable(user_id: number, oldName: string, newName: string) {
    const schema = this.getSchema(user_id);
    await this.sequelize.query(`ALTER TABLE "${schema}"."${oldName}" RENAME TO "${newName}"`);
    console.log(`Renamed table: ${schema}.${oldName} → ${schema}.${newName}`);
  }

  private async dropDynamicTable(user_id: number, tableName: string) {
    const schema = this.getSchema(user_id);
    await this.executeQuery(`DROP TABLE IF EXISTS "${schema}"."${tableName}" CASCADE`);
    console.log(`Dynamic table ${schema}.${tableName} dropped.`);
  }

  private async createBaseTable(dto: ContentTypeDTO, user_id: number) {
    const schema = this.getSchema(user_id);
    const tableName = dto.table_name;
    await this.ensureSchemaExists(schema);
    if (await this.tableExists(schema, tableName)) {
      console.log(`Table ${schema}.${tableName} already exists.`);
      return;
    }
    await this.defineAndSyncTable(schema, tableName);
  }

  // --- CRUD Methods ---

  async create(dto: ContentTypeDTO, user_id: number): Promise<ContentType> {
    const contentType = await ContentType.create({ ...dto, created_by: user_id });
    await this.createBaseTable(dto, user_id);

    const tableDef = this.getTableDefinition();

    // create ContentField metadata in parallel, skip 'id'
    await Promise.all(
      Object.entries(tableDef)
        .map(async ([columnName, columnDef]) => {
          const dataTypeKey = (columnDef.type as any).key;
          const fieldType = await FieldType.findOne({ where: { db_type: dataTypeKey } });

          if (!fieldType) console.warn(`FieldType for ${dataTypeKey} not found, using default string type`);

          return ContentField.create({
            name: columnName,
            content_type_id: contentType.id,
            field_type_id: fieldType ? fieldType.id : 1,
            is_required: columnDef.allowNull === false,
            default_value: (columnDef as any).defaultValue instanceof Function
              ? (columnDef as any).defaultValue().toString()
              : (columnDef as any).defaultValue?.toString() ?? null,
          });
        })
    );

    return contentType;
  }

  async update(id: number, dto: UpdateContentTypeDTO, user_id: number): Promise<ContentType> {
    const contentType = await ContentType.findByPk(id);
    if (!contentType) throw new NotFoundException('ContentType not found');

    const oldTableName = contentType.table_name;
    const updated = await contentType.update(dto);

    if (dto.table_name && dto.table_name !== oldTableName) {
      await this.renameDynamicTable(user_id, oldTableName, dto.table_name);
    }

    return updated;
  }

  async delete(id: number, user_id: number): Promise<{ message: string }> {
    const contentType = await ContentType.findByPk(id);
    if (!contentType) throw new NotFoundException('ContentType not found');

    await this.dropDynamicTable(user_id, contentType.table_name);
    await contentType.destroy();
    return { message: 'Content Type is deleted successfully.' };
  }

  async findAll(): Promise<ContentType[]> {
    return ContentType.findAll();
  }

  async findOne(id: number): Promise<ContentType> {
    const contentType = await ContentType.findByPk(id);
    if (!contentType) throw new NotFoundException('ContentType not found');
    return contentType;
  }
}