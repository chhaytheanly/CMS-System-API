import {
  Table, Column, Model, DataType,
  ForeignKey, BelongsTo, HasMany
} from 'sequelize-typescript';
import Navigation from './navigation.model';

@Table({
  tableName: 'cms_nav_navigation_items',
  timestamps: false,
  comment: 'Individual menu items, supports nested parent/child structure'
})
export class NavigationItem extends Model<NavigationItem> {
  @Column({
    type: DataType.BIGINT,
    autoIncrement: true,
    primaryKey: true,
    comment: 'Primary key of the navigation item'
  })
  id: number;

  @ForeignKey(() => Navigation)
  @Column({
    type: DataType.BIGINT,
    allowNull: false,
    comment: 'Reference to the parent navigation menu'
  })
  navigation_id: number;

  @BelongsTo(() => Navigation)
  navigation: Navigation;

  @ForeignKey(() => NavigationItem)
  @Column({
    type: DataType.BIGINT,
    allowNull: true,
    comment: 'Reference to parent item for dropdown menus (nullable)'
  })
  parent_id: number;

  @BelongsTo(() => NavigationItem)
  parent: NavigationItem;

  @HasMany(() => NavigationItem)
  children: NavigationItem[];

  @Column({
    type: DataType.STRING(120),
    allowNull: false,
    comment: 'Label for the menu item, e.g., "Home"'
  })
  label: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
    comment: 'URL or page slug the item points to'
  })
  url: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 1,
    comment: 'Order index to display items from left-to-right or top-to-bottom'
  })
  order_index: number;

  @Column({
    type: DataType.JSONB,
    allowNull: false,
    defaultValue: {},
    comment: 'Optional item settings: responsive visibility, icon, CSS overrides'
  })
  settings: Record<string, any>;
}

export default NavigationItem;