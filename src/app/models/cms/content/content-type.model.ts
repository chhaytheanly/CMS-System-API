import { Table, Column, Model, DataType, HasMany, ForeignKey, BelongsTo } from 'sequelize-typescript';
import ContentField from './content-field.model';
import User from '../../user/user.model';

@Table({
  tableName: 'cms_content_type',
  timestamps: true,
  updatedAt: false,
  comment: 'Defines content types such as Blog, Product, News, Page, Event.',
})
class ContentType extends Model<ContentType> {
  @Column({ type: DataType.BIGINT, autoIncrement: true, primaryKey: true, comment: 'Primary key for content type.' })
  id: number;

  @Column({ type: DataType.STRING(255), allowNull: false, unique: true, comment: 'Name of the content type (e.g., Blog, Product).' })
  name: string;

  @Column({ type: DataType.STRING(255), allowNull: false, unique: true, comment: 'Table Name for auto-generated table (e.g., articles, products).' })
  table_name: string;

  @Column({ type: DataType.STRING(255), allowNull: false, unique: true, comment: 'Unique slug identifier for the content type.' })
  slug: string;

  @Column({ type: DataType.STRING(500), allowNull: true, comment: 'Optional description of the content type.' })
  description: string;

  @HasMany(() => ContentField)
  fields: ContentField[];

  @ForeignKey(() => User)
  @Column({ type: DataType.BIGINT, allowNull: false })
  created_by: number;

  @BelongsTo(() => User)
  creator: User;
}

export default ContentType;