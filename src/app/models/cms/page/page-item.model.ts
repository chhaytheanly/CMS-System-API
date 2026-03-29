import {
  Table, Column, Model, DataType,
  ForeignKey, BelongsTo
} from 'sequelize-typescript';
import PageSection from './page-section.model';
import Template from '../template.model';

@Table({
  tableName: 'cms_page_items',
  timestamps: false,
  comment: 'Page items place content inside sections with a chosen template and positioning.'
})
class PageItem extends Model<PageItem> {
  @Column({
    type: DataType.BIGINT,
    autoIncrement: true,
    primaryKey: true,
    comment: 'Primary key of the page_items table.'
  })
  id: number;

  @ForeignKey(() => PageSection)
  @Column({
    type: DataType.BIGINT,
    allowNull: false,
    comment: 'Reference to the parent section.'
  })
  section_id: number;

  @BelongsTo(() => PageSection)
  section: PageSection;

  @ForeignKey(() => Template)
  @Column({
    type: DataType.BIGINT,
    allowNull: false,
    comment: 'Reference to the template used to render this item.'
  })
  template_id: number;

  @BelongsTo(() => Template)
  template: Template;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 1,
    comment: 'Fallback linear order (top-to-bottom/left-to-right).'
  })
  position: number;

  @Column({
    type: DataType.JSONB,
    allowNull: false,
    defaultValue: {},
    comment: 'Responsive grid coordinates per breakpoint for drag/drop positioning.'
  })
  coords: Record<string, any>;

  @Column({
    type: DataType.JSONB,
    allowNull: false,
    defaultValue: {},
    comment: 'Item-level overrides for the template (e.g., hide price).'
  })
  settings: Record<string, any>;
}

export default PageItem;