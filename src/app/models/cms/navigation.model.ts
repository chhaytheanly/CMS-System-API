import {
  Table, Column, Model, DataType, CreatedAt, UpdatedAt, ForeignKey, BelongsTo, HasMany
} from 'sequelize-typescript';
import Layout from './layout.model';
import NavigationItem from './navigation-item.model';

@Table({
  tableName: 'cms_nav_navigation',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  comment: 'Navigation menus attached to layouts or pages'
})
export class Navigation extends Model<Navigation> {
  @Column({
    type: DataType.BIGINT,
    autoIncrement: true,
    primaryKey: true,
    comment: 'Primary key of the navigation menu'
  })
  id: number;

  @ForeignKey(() => Layout)
  @Column({
    type: DataType.BIGINT,
    allowNull: true,
    comment: 'Optional reference to the layout using this navigation'
  })
  layout_id: number;

  @BelongsTo(() => Layout)
  layout: Layout;

  @Column({
    type: DataType.STRING(120),
    allowNull: false,
    comment: 'Menu name, e.g., "Main Menu" or "Footer Menu"'
  })
  name: string;

  @Column({
    type: DataType.STRING(120),
    allowNull: false,
    unique: true,
    comment: 'Slug identifier for this menu'
  })
  slug: string;

  @CreatedAt
  @Column({ comment: 'Timestamp when navigation was created' })
  created_at: Date;

  @UpdatedAt
  @Column({ comment: 'Timestamp when navigation was last updated' })
  updated_at: Date;

  @HasMany(() => NavigationItem)
  items: NavigationItem[];
}

export default Navigation;