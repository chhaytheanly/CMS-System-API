import { PartialType } from '@nestjs/mapped-types';
import { Transform } from 'class-transformer';
import { IsString, IsBoolean, IsOptional, IsEnum, IsIn } from 'class-validator';
import { DataTypes } from 'sequelize';

export class FieldTypeDTO {

    @IsString()
    name: string;  // Field name (e.g., price, author, status)

    @IsString()
    @IsIn([DataTypes.STRING.key, DataTypes.TEXT.key, DataTypes.CITEXT.key,
    DataTypes.INTEGER.key, DataTypes.BIGINT.key, DataTypes.FLOAT.key,
    DataTypes.DECIMAL.key, DataTypes.REAL.key, DataTypes.SMALLINT.key,
    DataTypes.MEDIUMINT.key, DataTypes.BOOLEAN.key, DataTypes.DATE.key,
    DataTypes.DATEONLY.key, DataTypes.TIME.key, DataTypes.JSON.key,
    DataTypes.JSONB.key, DataTypes.BLOB.key, DataTypes.UUID.key,
    DataTypes.ENUM.key, DataTypes.ARRAY.key, DataTypes.GEOMETRY.key,
    DataTypes.GEOGRAPHY.key, DataTypes.RANGE.key, DataTypes.TSVECTOR.key,
    DataTypes.HSTORE.key])  // Ensure db_type is one of the valid types
    db_type: string;  // Database type (e.g., STRING, INTEGER, etc.)

    @IsBoolean()
    @IsOptional()
    @Transform(({ value }) => {
        if (typeof value === 'boolean') return value;
        if (typeof value === 'string') {
            if (value.toLowerCase() === 'true') return true;
            if (value.toLowerCase() === 'false') return false;
        }
        return value;
    })
    is_relation: boolean;

    @IsOptional()
    @IsBoolean()
    @Transform(({ value }) => {
        if (typeof value === 'boolean') return value;
        if (typeof value === 'string') {
            if (value.toLowerCase() === 'true') return true;
            if (value.toLowerCase() === 'false') return false;
        }
        return value;
    })
    has_options?: boolean;

    @IsOptional()
    @IsString()
    description?: string;

}

export class UpdateFieldTypeDTO extends PartialType(FieldTypeDTO) {}