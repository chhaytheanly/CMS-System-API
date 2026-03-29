import {
  Table, Column, Model, DataType,
  ForeignKey, BelongsTo, HasMany
} from 'sequelize-typescript';
import Page from './page.model';
import PageItem from './page-item.model';

@Table({
  tableName: 'cms_page_sections',
  timestamps: false,
  comment: 'Sections are ordered blocks of a page (e.g., Hero, Product Grid).'
})
class PageSection extends Model<PageSection> {
  @Column({
    type: DataType.BIGINT,
    autoIncrement: true,
    primaryKey: true,
    comment: 'Primary key of the page_sections table.'
  })
  id: number;

  @ForeignKey(() => Page)
  @Column({
    type: DataType.BIGINT,
    allowNull: false,
    comment: 'Reference to the parent page.'
  })
  page_id: number;

  @BelongsTo(() => Page)
  page: Page;

  @Column({
    type: DataType.STRING(120),
    allowNull: false,
    comment: 'Name of the section (e.g., "Hero", "Product Grid").'
  })
  name: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 1,
    comment: 'Display order of the section within the page.'
  })
  order_index: number;

  @Column({
    type: DataType.JSONB,
    allowNull: false,
    defaultValue: {
      sm: { columns: 1, gap: 8 },
      md: { columns: 6, gap: 12 },
      lg: { columns: 12, gap: 16 }
    },
    comment: 'Responsive grid settings for the section (per breakpoint).'
  })
  grid_settings: object;

  @HasMany(() => PageItem)
  items: PageItem[];
}

export default PageSection;