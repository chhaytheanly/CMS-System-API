import {
    Table, Column, Model, DataType,
    CreatedAt, UpdatedAt, ForeignKey, BelongsTo, HasMany,
    BelongsToMany
} from 'sequelize-typescript';
import PageSection from './page-section.model';
import User from '../../user/user.model';
import PageLayout from './page-layout.model';
import Layout from '../layout.model';

@Table({
    tableName: 'cms_pages',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    comment: 'CMS Pages: Top-level entities representing a single page (e.g., Home, Shop).'
})
class Page extends Model<Page> {
    @Column({
        type: DataType.BIGINT,
        autoIncrement: true,
        primaryKey: true,
        comment: 'Primary key of the page table.'
    })
    id: number;

    @Column({
        type: DataType.STRING(120),
        allowNull: false,
        comment: 'Human-readable page name for admin/editor reference.'
    })
    name: string;

    @Column({
        type: DataType.STRING(200),
        allowNull: false,
        unique: true,
        comment: 'Unique slug/URL path for the page (e.g., "/home", "/shop").'
    })
    slug: string;

    @Column({
        type: DataType.STRING(20),
        allowNull: false,
        defaultValue: 'published',
        comment: 'Page status: draft | published | archived.'
    })
    status: string;

    @ForeignKey(() => User)
    @Column({
        type: DataType.BIGINT,
        allowNull: true,
        comment: 'Reference to the user who created this page.'
    })
    created_by: number;

    @BelongsTo(() => User)
    creator: User;

    @CreatedAt
    @Column({
        type: DataType.DATE,
        comment: 'Timestamp when the page was created.'
    })
    created_at: Date;

    @UpdatedAt
    @Column({
        type: DataType.DATE,
        comment: 'Timestamp when the page was last updated.'
    })
    updated_at: Date;

    @HasMany(() => PageSection)
    sections: PageSection[];

    @BelongsToMany(() => Layout, () => PageLayout)
    layouts: Layout[];
}

export default Page;