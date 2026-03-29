import FieldType from "@/app/models/cms/content/field-type.model";

export class FieldTypeSeeder {
    public static async seed() {
        try {
            await this.seedFieldTypes();
            console.log('\x1b[32m%s\x1b[0m', '✅ Seeding Field Types completed successfully.');
        } catch (error) {
            console.error('❌ Seeding Field Types failed:', error);
        }
    }

    private static async seedFieldTypes() {
        await FieldType.bulkCreate(small_data, {
            ignoreDuplicates: true,
            returning: true,
        });
    }
}


const data = [
    { name: 'varchar', description: 'Variable-length string.', is_relation: false, has_options: false, db_type: 'VARCHAR' },  // String / Text types
    { name: 'char', description: 'Fixed-length string.', is_relation: false, has_options: false, db_type: 'CHAR' },
    { name: 'text', description: 'Unlimited-length text.', is_relation: false, has_options: false, db_type: 'TEXT' },
    { name: 'smallint', description: 'Small integer (-32k to 32k).', is_relation: false, has_options: false, db_type: 'SMALLINT' },    // Numeric types
    { name: 'integer', description: 'Standard integer.', is_relation: false, has_options: false, db_type: 'INTEGER' },
    { name: 'bigint', description: 'Large integer.', is_relation: false, has_options: false, db_type: 'BIGINT' },
    { name: 'decimal', description: 'Exact numeric with precision.', is_relation: false, has_options: false, db_type: 'DECIMAL' },
    { name: 'numeric', description: 'Exact numeric, similar to decimal.', is_relation: false, has_options: false, db_type: 'NUMERIC' },
    { name: 'real', description: 'Single-precision floating-point number.', is_relation: false, has_options: false, db_type: 'REAL' },
    { name: 'double precision', description: 'Double-precision floating-point number.', is_relation: false, has_options: false, db_type: 'DOUBLE PRECISION' },
    { name: 'serial', description: 'Auto-incrementing integer.', is_relation: false, has_options: false, db_type: 'SERIAL' },
    { name: 'bigserial', description: 'Auto-incrementing big integer.', is_relation: false, has_options: false, db_type: 'BIGSERIAL' },
    { name: 'boolean', description: 'True/False field.', is_relation: false, has_options: false, db_type: 'BOOLEAN' }, // Boolean
    { name: 'date', description: 'Date only.', is_relation: false, has_options: false, db_type: 'DATE' }, // Date / Time
    { name: 'time', description: 'Time only.', is_relation: false, has_options: false, db_type: 'TIME' },
    { name: 'timetz', description: 'Time with timezone.', is_relation: false, has_options: false, db_type: 'TIMETZ' },
    { name: 'timestamp', description: 'Date and time.', is_relation: false, has_options: false, db_type: 'TIMESTAMP' },
    { name: 'timestamptz', description: 'Timestamp with timezone.', is_relation: false, has_options: false, db_type: 'TIMESTAMPTZ' },
    { name: 'interval', description: 'Time interval.', is_relation: false, has_options: false, db_type: 'INTERVAL' },     // JSON / Binary
    { name: 'json', description: 'JSON data.', is_relation: false, has_options: false, db_type: 'JSON' },
    { name: 'jsonb', description: 'Binary JSON data, better for indexing.', is_relation: false, has_options: false, db_type: 'JSONB' },
    { name: 'bytea', description: 'Binary data (files, blobs).', is_relation: false, has_options: false, db_type: 'BYTEA' },
    { name: 'array', description: 'Array of any type.', is_relation: false, has_options: false, db_type: 'INTEGER[]' },    // Arrays
    { name: 'uuid', description: 'Universally unique identifier.', is_relation: false, has_options: false, db_type: 'UUID' },  // UUID
    { name: 'enum', description: 'Predefined set of values.', is_relation: false, has_options: true, db_type: 'ENUM' },  // Enum / Select
    { name: 'user', description: 'Reference to a user (relation).', is_relation: true, has_options: false, db_type: 'BIGINT' },     // Relations (Foreign Keys)
    { name: 'relation', description: 'Reference to another content type (relation).', is_relation: true, has_options: false, db_type: 'BIGINT' }, // Money
    { name: 'money', description: 'Currency values.', is_relation: false, has_options: false, db_type: 'MONEY' },
    { name: 'number', description: 'Numeric value.', is_relation: false, has_options: false, db_type: 'INTEGER' }, // Additional common types
];


const small_data = [
    { name: 'varchar', description: 'Variable-length string.', is_relation: false, has_options: false, db_type: 'VARCHAR', length: 255 },
    { name: 'string', description: 'Variable-length string.', is_relation: false, has_options: false, db_type: 'STRING'},
    { name: 'text', description: 'Long text field.', is_relation: false, has_options: false, db_type: 'TEXT' },
    { name: 'char', description: 'Fixed-length string.', is_relation: false, has_options: false, db_type: 'CHAR', length: 10 },
    { name: 'boolean', description: 'True/False field.', is_relation: false, has_options: false, db_type: 'BOOLEAN' },
    { name: 'double', description: 'Double-precision number.', is_relation: false, has_options: false, db_type: 'DOUBLE' },
    { name: 'date', description: 'Date field.', is_relation: false, has_options: false, db_type: 'DATE' },
    { name: 'uuid', description: 'Unique identifier.', is_relation: false, has_options: false, db_type: 'UUID' },
    { name: 'enum', description: 'Predefined set of values.', is_relation: false, has_options: true, db_type: 'ENUM' },
    { name: 'relation', description: 'Foreign key to another table.', is_relation: true, has_options: false, db_type: 'BIGINT' },
    { name: 'decimal', description: 'Decimal number.', is_relation: false, has_options: false, db_type: 'DECIMAL' },
    { name: 'bigint', description: 'Large integer.', is_relation: false, has_options: false, db_type: 'BIGINT' },
    { name: 'number', description: 'Numeric value.', is_relation: false, has_options: false, db_type: 'INTEGER' }, 
    { name: 'integer', description: 'Standard integer.', is_relation: false, has_options: false, db_type: 'INTEGER' },
];

