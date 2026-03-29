import {
  Table, Column, Model, DataType, ForeignKey, BelongsTo
} from 'sequelize-typescript';
import Page from './page.model';
import Layout from '../layout.model';

@Table({
  tableName: 'cms_page_layouts',
  timestamps: false,
  comment: 'Join table linking Pages to Layouts with a specific role (header, sidebar, footer, banner).'
})
class PageLayout extends Model<PageLayout> {
  @ForeignKey(() => Page)
  @Column({
    type: DataType.BIGINT,
    allowNull: false,
    comment: 'Reference to the page that uses this layout.'
  })
  page_id: number;

  @BelongsTo(() => Page)
  page: Page;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
    comment: 'Render order index for layouts on a page'
  })
  order_index: number;

  @ForeignKey(() => Layout)
  @Column({
    type: DataType.BIGINT,
    allowNull: false,
    comment: 'Reference to the layout assigned to the page.'
  })
  layout_id: number;

  @BelongsTo(() => Layout)
  layout: Layout;

  @Column({
    type: DataType.ENUM('header', 'sidebar', 'footer', 'banner'),
    allowNull: false,
    comment: 'Specifies the role of the layout for the page (e.g., header, sidebar, footer, or banner).'
  })
  type: 'header' | 'sidebar' | 'footer' | 'banner';
}

export default PageLayout;