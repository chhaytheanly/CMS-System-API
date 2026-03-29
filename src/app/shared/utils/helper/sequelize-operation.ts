import { DataTypes, ModelAttributes, Op, Sequelize } from "sequelize";
import { Order } from "sequelize";
import { Pagination } from "../../interface/pagination.interface";
import ContentType from "@/app/models/cms/content/content-type.model";
import ContentField from "@/app/models/cms/content/content-field.model";
import FieldType from "@/app/models/cms/content/field-type.model";
import { getDefaultSettings } from "http2";


export function buildPagination(params?: { page?: number; limit?: number }) {
    const page = Math.max(Number(params?.page) || 1, 1);
    const limit = Math.max(Number(params?.limit) || 10, 1);
    const offset = (page - 1) * limit;

    return { offset, limit, page };
}

export function buildSortAndConditions(
    params?: { sort?: string; order?: string },
    sortableFields: Record<string, string> = {}
): {
    sort: Order;
    sortConditions: Record<string, any>;
} {
    const sortField = params?.sort || 'id';
    const sortOrder = ['ASC', 'DESC'].includes(params?.order?.toUpperCase() || '') ? params!.order!.toUpperCase() : 'DESC';

    const sort: Order = [];
    const sortConditions: Record<string, any> = {};

    // Support for nested columns like `$transaction.renter.name$`
    const column = sortableFields[sortField] || sortField;
    sort.push([column, sortOrder]);

    // Optional: add a sort condition for non-null values only for flat fields
    if (!column.startsWith('$')) {
        sortConditions[column] = { [Op.ne]: null };
    }

    return { sort, sortConditions };
}


export function buildSearchConditions(
    search?: string,
    fields: string[] = [],
    dbConnection: string = process.env.DB_CONNECTION || 'mysql' // default fallback
): Record<string, any> {
    if (!search || fields.length === 0) return {};

    const likeOperator = dbConnection === 'postgres' ? Op.iLike : Op.like;
    const searchTerm = `%${search}%`;

    return {
        [Op.or]: fields.map(field => ({
            [field]: { [likeOperator]: searchTerm }
        })),
    };
}

export type FilterMapper = (value: any) => [string, any];

export type FilterOptions = {
    allowedFilters: {
        [key: string]: (value: any) => [string, any];
    };
};

export function buildFilterConditions(
    filters: Record<string, any> = {},
    options: FilterOptions
): Record<string, any> {
    const filterConditions: Record<string, any> = {};

    for (const [key, value] of Object.entries(filters)) {
        // Skip invalid values
        if (
            value === undefined ||
            value === null ||
            value === '' ||
            (typeof value === 'number' && isNaN(value)) ||
            (typeof value === 'string' && ['undefined', 'null', 'NaN'].includes(value))
        ) {
            continue;
        }

        const mapper = options.allowedFilters[key];
        if (mapper) {
            const [field, condition] = mapper(value);
            if (field === '__skip__' || condition === undefined) {
                continue;
            }
            filterConditions[field] = condition;
        }
    }
    return filterConditions;
}

export function getPagination({
    limit,
    page,
    total_items
}): Pagination {
    return {
        currentPage: page,
        perPage: limit,
        totalPages: Math.ceil(total_items / limit),
        totalItems: total_items
    }
}


/**
 * Generate or update a content table dynamically per user.
 * @param sequelize Sequelize instance
 * @param contentType ContentType object
 * @param userIdentifier User-specific prefix (ID or sanitized username)
 */
export async function generateContentTable(
    sequelize: Sequelize,
    contentType: ContentType,
    userIdentifier: string
) {
    const schema = `cms_${userIdentifier}`;
    await sequelize.createSchema(schema, {}).catch(() => {});

    const fields = await ContentField.findAll({
        where: { content_type_id: contentType.id },
        include: [FieldType],
    });

    const columns: ModelAttributes = {};

    // Always include ID primary key first
    columns.id = {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
    };

    for (const field of fields) {
        const fieldType = field.fieldType;
        if (!fieldType) continue;

        let dataType: any;
        switch (fieldType.name) {
            case 'varchar':
            case 'char':
                dataType = DataTypes.STRING(field.length || 255);
                break;
            case 'text':
                dataType = DataTypes.TEXT;
                break;
            case 'integer':
            case 'smallint':
                dataType = DataTypes.INTEGER;
                break;
            case 'bigint':
                dataType = DataTypes.BIGINT;
                break;
            case 'decimal':
            case 'numeric':
                dataType = DataTypes.DECIMAL(field.precision, field.scale);
                break;
            case 'boolean':
                dataType = DataTypes.BOOLEAN;
                break;
            case 'date':
                dataType = DataTypes.DATEONLY;
                break;
            case 'timestamp':
                dataType = DataTypes.DATE;
                break;
            case 'json':
            case 'jsonb':
                dataType = DataTypes.JSON;
                break;
            case 'uuid':
                dataType = DataTypes.UUID;
                break;
            default:
                dataType = DataTypes.STRING;
        }

        columns[field.name] = { type: dataType, allowNull: !field.is_required};
    }

    await sequelize.define(contentType.table_name, columns, {
        tableName: contentType.table_name,
        schema,
        timestamps: true,
    }).sync({ alter: true });
}