import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import ContentField from './content-field.model';

@Table({
    tableName: 'cms_field_type',
    timestamps: true,
    updatedAt: false,
    comment: 'Stores definitions of field types for CMS content fields (e.g., string, number, user, select, relation).',
})
class FieldType extends Model<FieldType> {
    @Column({
        type: DataType.BIGINT,
        autoIncrement: true,
        primaryKey: true,
        comment: 'Primary key for the field type.',
    })
    id: number;

    @Column({
        type: DataType.STRING(100),
        allowNull: false,
        unique: true,
        comment: 'Name of the field type (e.g., string, number, boolean, date, select, user, relation).',
    })
    name: string;

    @Column({
        type: DataType.STRING(255),
        allowNull: true,
        comment: 'Optional description for the field type.',
    })
    description?: string;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: false,
        comment: 'True if this field type represents a relation (e.g., user, another content type).',
    })
    is_relation: boolean;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: false,
        comment: 'True if this field type can have options (for select fields).',
    })
    has_options: boolean;

    @Column({
        type: DataType.STRING(50),
        allowNull: true,
        comment: 'Optional JS/DB type mapping for code generation (e.g., VARCHAR, INT, BOOLEAN).',
    })
    db_type?: string;

    @HasMany(() => ContentField, { onDelete: 'CASCADE', hooks: true })
    contentFields: ContentField[];
}

export default FieldType;