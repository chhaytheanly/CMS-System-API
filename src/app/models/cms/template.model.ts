import {
    Table, Column, Model, DataType
} from 'sequelize-typescript';

@Table({
    tableName: 'cms_tpl_templates',
    timestamps: false,
    comment: 'Templates define how content of a given type is rendered.'
})
class Template extends Model<Template> {
    @Column({
        type: DataType.BIGINT,
        autoIncrement: true,
        primaryKey: true,
        comment: 'Primary key of the templates table.'
    })
    id: number;

    @Column({
        type: DataType.BIGINT,
        allowNull: false,
        comment: 'Reference to the content type this template is for.'
    })
    content_type_id: number;

    @Column({
        type: DataType.STRING(120),
        allowNull: false,
        comment: 'Human-readable template name (e.g., "Product Card").'
    })
    name: string;

    @Column({
        type: DataType.STRING(120),
        allowNull: false,
        unique: true,
        comment: 'Unique slug identifier for the template (e.g., "product-card").'
    })
    slug: string;

    @Column({
        type: DataType.JSONB,
        allowNull: false,
        defaultValue: {},
        comment: 'Default settings for this template.'
    })
    default_settings: object;
}

export default Template;