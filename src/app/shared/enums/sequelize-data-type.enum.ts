import { DataTypes } from "sequelize";

export const sequelizeValidDbTypes = [
    "VARCHAR",
    "TIMESTAMP",
    DataTypes.STRING.key,     // VARCHAR
    DataTypes.TEXT.key,       // Text (long string)
    DataTypes.CITEXT.key,     // Case-insensitive text (PostgreSQL)
    DataTypes.INTEGER.key,    // Integer
    DataTypes.BIGINT.key,     // Big integer
    DataTypes.FLOAT.key,      // Float
    DataTypes.DECIMAL.key,    // Decimal
    DataTypes.REAL.key,       // Real number
    DataTypes.SMALLINT.key,   // Small integer
    DataTypes.MEDIUMINT.key,  // Medium integer
    DataTypes.BOOLEAN.key,    // Boolean
    DataTypes.DATE.key,       // Date and time
    DataTypes.DATEONLY.key,   // Date only
    DataTypes.TIME.key,       // Time
    DataTypes.JSON.key,       // JSON object
    DataTypes.JSONB.key,      // Binary JSON (PostgreSQL)
    DataTypes.BLOB.key,       // Binary large object
    DataTypes.UUID.key,       // UUID
    DataTypes.ENUM.key,       // Enum type
    DataTypes.ARRAY.key,      // Array type (PostgreSQL)
    DataTypes.GEOMETRY.key,   // Geometric data (PostGIS)
    DataTypes.GEOGRAPHY.key,  // Geography data (PostGIS)
    DataTypes.RANGE.key,      // Range type (PostgreSQL)
    DataTypes.TSVECTOR.key,   // Full-text search vector
    DataTypes.HSTORE.key,     // HSTORE (key-value pairs)
    DataTypes.ABSTRACT.key,   // Abstract (for polymorphic relations)
    DataTypes.INTEGER.UNSIGNED.key,  // Unsigned integer
    DataTypes.FLOAT.UNSIGNED.key,    // Unsigned float
    DataTypes.BIGINT.UNSIGNED.key,   // Unsigned big integer
    DataTypes.DECIMAL.UNSIGNED.key,  // Unsigned decimal
];

export enum FieldDbTypeEnum {
    VARCHAR = "VARCHAR",
    STRING = "STRING",
    TEXT = "TEXT",
    CITEXT = "CITEXT",
    CHAR = "CHAR",
    BOOLEAN = "BOOLEAN",
    INTEGER = "INTEGER",
    BIGINT = "BIGINT",
    FLOAT = "FLOAT",
    DECIMAL = "DECIMAL",
    REAL = "REAL",
    SMALLINT = "SMALLINT",
    MEDIUMINT = "MEDIUMINT",
    DATE = "DATE",
    DATEONLY = "DATEONLY",
    TIME = "TIME",
    JSON = "JSON",
    JSONB = "JSONB",
    BLOB = "BLOB",
    UUID = "UUID",
    ENUM = "ENUM",
    ARRAY = "ARRAY",
    GEOMETRY = "GEOMETRY",
    GEOGRAPHY = "GEOGRAPHY",
    RANGE = "RANGE",
    TSVECTOR = "TSVECTOR",
    HSTORE = "HSTORE",
    ABSTRACT = "ABSTRACT",
}

export const FieldTypeToSequelize: Record<FieldDbTypeEnum, any> = {
    [FieldDbTypeEnum.VARCHAR]: DataTypes.STRING,
    [FieldDbTypeEnum.STRING]: DataTypes.STRING,
    [FieldDbTypeEnum.TEXT]: DataTypes.TEXT,
    [FieldDbTypeEnum.CITEXT]: DataTypes.CITEXT,
    [FieldDbTypeEnum.CHAR]: DataTypes.CHAR,
    [FieldDbTypeEnum.BOOLEAN]: DataTypes.BOOLEAN,
    [FieldDbTypeEnum.INTEGER]: DataTypes.INTEGER,
    [FieldDbTypeEnum.BIGINT]: DataTypes.BIGINT,
    [FieldDbTypeEnum.FLOAT]: DataTypes.FLOAT,
    [FieldDbTypeEnum.DECIMAL]: DataTypes.DECIMAL,
    [FieldDbTypeEnum.REAL]: DataTypes.REAL,
    [FieldDbTypeEnum.SMALLINT]: DataTypes.SMALLINT,
    [FieldDbTypeEnum.MEDIUMINT]: DataTypes.MEDIUMINT,
    [FieldDbTypeEnum.DATE]: DataTypes.DATE,
    [FieldDbTypeEnum.DATEONLY]: DataTypes.DATEONLY,
    [FieldDbTypeEnum.TIME]: DataTypes.TIME,
    [FieldDbTypeEnum.JSON]: DataTypes.JSON,
    [FieldDbTypeEnum.JSONB]: DataTypes.JSONB,
    [FieldDbTypeEnum.BLOB]: DataTypes.BLOB,
    [FieldDbTypeEnum.UUID]: DataTypes.UUID,
    [FieldDbTypeEnum.ENUM]: DataTypes.ENUM,      // will require options at runtime
    [FieldDbTypeEnum.ARRAY]: DataTypes.ARRAY,
    [FieldDbTypeEnum.GEOMETRY]: DataTypes.GEOMETRY,
    [FieldDbTypeEnum.GEOGRAPHY]: DataTypes.GEOGRAPHY,
    [FieldDbTypeEnum.RANGE]: DataTypes.RANGE,
    [FieldDbTypeEnum.TSVECTOR]: DataTypes.TSVECTOR,
    [FieldDbTypeEnum.HSTORE]: DataTypes.HSTORE,
    [FieldDbTypeEnum.ABSTRACT]: DataTypes.ABSTRACT,
};

export function getSequelizeType(field: any) {
    const dbType = field.fieldType?.db_type?.toUpperCase() as FieldDbTypeEnum;

    if (!dbType || !FieldTypeToSequelize[dbType]) {
        throw new Error(`Unsupported field type: ${dbType}`);
    }

    if (dbType === FieldDbTypeEnum.ENUM) {
        if (!field.options || field.options.length === 0) {
            throw new Error(`ENUM field "${field.name}" requires options`);
        }
        return DataTypes.ENUM(...field.options);
    }

    if (dbType === FieldDbTypeEnum.STRING || dbType === FieldDbTypeEnum.VARCHAR) {
        return field.length ? DataTypes.STRING(field.length) : DataTypes.STRING(255);
    }

    if (dbType === FieldDbTypeEnum.CHAR) {
        return field.length ? DataTypes.CHAR(field.length) : DataTypes.CHAR(10);
    }

    if (dbType === FieldDbTypeEnum.DECIMAL) {
        return field.precision && field.scale != null
            ? DataTypes.DECIMAL(field.precision, field.scale)
            : DataTypes.DECIMAL;
    }

    return FieldTypeToSequelize[dbType];
}