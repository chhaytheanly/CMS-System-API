import {
  Table, Column, Model, DataType, CreatedAt, UpdatedAt, HasMany,
  BelongsToMany
} from 'sequelize-typescript';
import Navigation from './navigation.model';
import Page from './page/page.model';
import PageLayout from './page/page-layout.model';

@Table({
  tableName: 'cms_layouts',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  comment: 'Reusable page layouts with header/footer/sidebar sections'
})
class Layout extends Model<Layout> {
  @Column({
    type: DataType.BIGINT,
    autoIncrement: true,
    primaryKey: true,
    comment: 'Primary key of the layout'
  })
  id: number;

  @Column({
    type: DataType.STRING(120),
    allowNull: false,
    comment: 'Layout name (e.g., Default Layout, Landing Layout)'
  })
  name: string;

  @Column({
    type: DataType.STRING(120),
    allowNull: false,
    unique: true,
    comment: 'Unique slug identifier for the layout'
  })
  slug: string;

  @Column({
    type: DataType.JSONB,
    allowNull: false,
    defaultValue: {},
    comment: 'Optional JSON settings (container type, sidebar visibility, etc.)'
  })
  settings: Record<string, any>;

  @CreatedAt
  @Column({ comment: 'Timestamp when layout was created' })
  created_at: Date;

  @UpdatedAt
  @Column({ comment: 'Timestamp when layout was last updated' })
  updated_at: Date;

  @HasMany(() => Navigation)
  navigations: Navigation[];

  @BelongsToMany(() => Page, () => PageLayout)
  pages: Page[];
}

export default Layout;