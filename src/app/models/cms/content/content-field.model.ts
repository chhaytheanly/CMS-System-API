import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import ContentType from './content-type.model';
import FieldType from './field-type.model';

@Table({
  tableName: 'cms_content_field',
  timestamps: true,
  updatedAt: false,
  comment: 'Defines custom fields for each content type (e.g., price, author, status, user selection, dropdown).',
})
class ContentField extends Model<ContentField> {

  @Column({ type: DataType.BIGINT, autoIncrement: true, primaryKey: true, comment: 'Primary key for content field.' })
  id: number;

  @ForeignKey(() => ContentType)
  @Column({ type: DataType.BIGINT, allowNull: false, comment: 'Foreign key to cms_content_type.' })
  content_type_id: number;

  @BelongsTo(() => ContentType) contentType: ContentType;

  @Column({ type: DataType.STRING(255), allowNull: false, comment: 'Field name (e.g., price, author, status).' })
  name: string;

  @ForeignKey(() => FieldType)
  @Column({ type: DataType.BIGINT, allowNull: false, comment: 'Reference to field type definition in cms_field_type.' })
  field_type_id: number;

  @BelongsTo(() => FieldType) fieldType: FieldType;

  @Column({ type: DataType.BOOLEAN, defaultValue: false, comment: 'Whether the field is required.' })
  is_required: boolean;

  @Column({ type: DataType.INTEGER, allowNull: true, comment: 'Optional length for string types (overrides FieldType.length if set).' })
  length?: number;

  @Column({ type: DataType.INTEGER, allowNull: true, comment: 'Optional precision for numeric types (overrides FieldType.precision if set).' })
  precision?: number;

  @Column({ type: DataType.INTEGER, allowNull: true, comment: 'Optional scale for numeric types (overrides FieldType.scale if set).' })
  scale?: number;

  @Column({ type: DataType.STRING(255), allowNull: true, comment: 'Optional default value for this field.' })
  default_value?: string;

  @Column({ type: DataType.JSON, allowNull: true, comment: 'Options for select fields (only if fieldType.has_options = true).' })
  options?: string[];

  @Column({ type: DataType.BOOLEAN, defaultValue: false, comment: 'True if this field type represents a relation (e.g., user, another content type).' })
  is_relation: boolean;

  @Column({ type: DataType.STRING(255), allowNull: true, comment: 'Target model name for relation fields (e.g., User, Category).' })
  relation_target?: string;

  @Column({ type: DataType.STRING(50), allowNull: true, comment: 'Relation type (one-to-one, one-to-many, many-to-many).' })
  relation_type?: string;

  @Column({ type: DataType.BOOLEAN, defaultValue: false, comment: 'True if this field can be used in search queries.' })
  is_searchable: boolean;

  @Column({ type: DataType.BOOLEAN, defaultValue: false, comment: 'True if this field can be used in filter conditions.' })
  is_filterable: boolean;

  @Column({ type: DataType.BOOLEAN, defaultValue: false, comment: 'True if this field can be used in sorting (ORDER BY).' })
  is_sortable: boolean;

  @Column({ type: DataType.BOOLEAN, defaultValue: true, comment: 'True if this field is writable (can be set by API clients).' })
  is_writable: boolean;

  @Column({ type: DataType.BOOLEAN, defaultValue: true, comment: 'True if this field should be exposed in public APIs.' })
  is_exposed: boolean;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
    comment: 'True if this field supports multiple locales (e.g., { en: "...", kh: "..." }). Stored as JSONB in content tables.',
  })
  is_localized: boolean;
}

export default ContentField;