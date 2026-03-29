import { Op, WhereOptions, IncludeOptions } from "sequelize";
import { QueryOptionsDto } from "../../dto/query";
import { BadRequestException } from "@nestjs/common";

/**
 * Build dynamic where/include/order arrays from QueryOptionsDto
 * Throws errors if a client requests fields or relations they are not allowed to access
 */
export function buildDynamicQuery(options: QueryOptionsDto, model: any) {
    const where: WhereOptions = {};
    const includeMap: Record<string, IncludeOptions> = {};
    const order: any[] = [];

    const isStringLike = (attrTypeKey: string) =>
        ["STRING", "TEXT", "CHAR", "CITEXT"].includes(attrTypeKey?.toUpperCase?.());

    // -----------------
    // 1. Filters
    // -----------------
    if (options.filters) {
        for (const [key, value] of Object.entries(options.filters)) {
            if (key.includes(".")) {
                const [relation, relField] = key.split(".");
                const assoc = model.associations?.[relation];
                if (!assoc) throw new BadRequestException(`Relation "${relation}" does not exist`);

                // check if relation allows filtering
                if (!assoc.target.rawAttributes[relField]?.is_filterable) {
                    throw new BadRequestException(`Field "${relation}.${relField}" cannot be used in filters`);
                }

                if (!includeMap[relation]) {
                    includeMap[relation] = { association: relation, where: {}, required: true };
                }

                includeMap[relation].where = {
                    ...includeMap[relation].where,
                    [relField]: value,
                };
            } else {
                if (!(key in model.rawAttributes)) {
                    throw new BadRequestException(`Field "${key}" does not exist`);
                }
                if (!model.rawAttributes[key].is_filterable) {
                    throw new BadRequestException(`Field "${key}" cannot be used in filters`);
                }
                where[key] = value;
            }
        }
    }

    // -----------------
    // 2. Search
    // -----------------
    if (options.search) {
        const searchConditions: any[] = [];

        // local fields
        for (const [attrName, attr] of Object.entries(model.rawAttributes)) {
            if (!(attr as any).is_searchable) continue;
            const typeKey = (attr as any).type?.key || (attr as any).type?.toString?.();
            if (isStringLike(typeKey)) {
                searchConditions.push({ [attrName]: { [Op.iLike]: `%${options.search}%` } });
            }
        }

        // relation fields
        for (const [assocName, assoc] of Object.entries(model.associations || {})) {
            const targetAttrs = (assoc as any).target?.rawAttributes || {};
            const candidateFields = Object.entries(targetAttrs)
                .filter(([_, f]: any) => f.is_searchable)
                .map(([k]) => k);
            const foundField = candidateFields[0];
            if (!foundField) continue;

            if (!includeMap[assocName]) {
                includeMap[assocName] = {
                    association: assocName,
                    where: { [Op.or]: [{ [foundField]: { [Op.iLike]: `%${options.search}%` } }] },
                    required: false,
                };
            } else {
                const existingWhere = includeMap[assocName].where || {};
                includeMap[assocName].where = {
                    [Op.and]: [
                        existingWhere,
                        { [Op.or]: [{ [foundField]: { [Op.iLike]: `%${options.search}%` } }] },
                    ],
                };
            }
        }

        if (searchConditions.length) {
            where[Op.or as any] = searchConditions;
        }
    }

    // -----------------
    // 3. Sorting
    // -----------------
    if (options.sort) {
        for (const s of options.sort) {
            if (s.field.includes(".")) {
                const [relation, relField] = s.field.split(".");
                const assoc = model.associations?.[relation];
                if (!assoc) throw new BadRequestException(`Relation "${relation}" does not exist`);
                if (!assoc.target.rawAttributes[relField]?.is_sortable) {
                    throw new BadRequestException(`Field "${relation}.${relField}" cannot be used for sorting`);
                }

                if (!includeMap[relation]) {
                    includeMap[relation] = { association: relation, required: false };
                }

                order.push([{ model: assoc.target, as: relation }, relField, s.direction]);
            } else {
                if (!(s.field in model.rawAttributes)) {
                    throw new BadRequestException(`Field "${s.field}" does not exist`);
                }
                if (!model.rawAttributes[s.field].is_sortable) {
                    throw new BadRequestException(`Field "${s.field}" cannot be used for sorting`);
                }
                order.push([s.field, s.direction]);
            }
        }
    }

    // -----------------
    // 4. Include only requested relations
    // -----------------
    if (options.include?.length) {
        for (const rel of options.include) {
            if (!model.associations[rel]) {
                throw new BadRequestException(`Relation "${rel}" does not exist`);
            }
            if (!includeMap[rel]) includeMap[rel] = { association: rel, required: false };
        }
    }

    const include: IncludeOptions[] = Object.values(includeMap);

    return { where, include, order };
}

// -----------------
// Handle field selection
// -----------------
export function buildSelectedFields(query: QueryOptionsDto, model: any) {
    const selectedFields: string[] = [];
    const includeAttrs: Record<string, string[]> = {};

    if (!query.fields?.length) return { selectedFields: undefined, includeAttrs: {} };

    for (const f of query.fields) {
        if (f.includes(".")) {
            const [relation, ...rest] = f.split(".");
            const relField = rest.join(".");
            const assoc = model.associations[relation];

            if (!assoc) {
                throw new BadRequestException(`Relation "${relation}" does not exist`);
            }

            if (!assoc.target.rawAttributes[relField]?.is_exposed) {
                throw new BadRequestException(`Field "${relation}.${relField}" is not exposed`);
            }

            if (!includeAttrs[relation]) includeAttrs[relation] = [];
            includeAttrs[relation].push(relField);
        } else {
            if (!(f in model.getAttributes())) {
                throw new BadRequestException(`Field "${f}" does not exist`);
            }

            if (!model.rawAttributes[f].is_exposed) {
                throw new BadRequestException(`Field "${f}" is not exposed`);
            }

            

            selectedFields.push(f);
        }
    }

    return {
        selectedFields: selectedFields.length ? selectedFields : undefined,
        includeAttrs,
    };
}