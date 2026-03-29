import { DynamicModelService } from "@/app/common/services/dynamic_model";
import { QueryOptionsDto } from "@/app/shared/dto/query";
import { buildDynamicQuery, buildSelectedFields } from "@/app/shared/utils/helper/dynamic-filter-builder";
import { BadRequestException, Injectable } from "@nestjs/common";

@Injectable()
export class TableDataService {
    constructor(private readonly dynamicService: DynamicModelService) { }

    async getModel(slug: string) {
        return await this.dynamicService.getModel(slug);
    }

    /**
     * Get paginated content with filters/search/sort/includes
     */
    async getContent(slug: string, query: QueryOptionsDto) {
        try {
            const model = await this.dynamicService.getModel(slug);

            const limit = query.limit ?? 20;
            const page = query.page ?? 1;
            const offset = (page - 1) * limit;

            const { selectedFields, includeAttrs } = buildSelectedFields(query, model);

            // Build dynamic query options using helper
            const { where, include, order } = buildDynamicQuery(query, model);

            // Apply attributes to include relations
            for (const inc of include) {
                if (inc.association && includeAttrs[(inc as any).association]) {
                    inc.attributes = includeAttrs[(inc as any).association];
                }
            }

            const { rows, count } = await model.findAndCountAll({
                where,
                attributes: selectedFields,
                include,
                limit,
                offset,
                order: order.length ? order : [["createdAt", "DESC"]],
            });

            return {
                data: rows.map((r: any) => (typeof r.toJSON === "function" ? r.toJSON() : r)),
                meta: {
                    totalItems: count,
                    currentPage: page,
                    perPage: limit,
                    totalPages: Math.ceil(count / limit),
                },
            };
        } catch (err: any) {
            console.log(err)
            throw new BadRequestException(err.message || "Failed to fetch content");
        }
    }

    /**
     * Get all rows with relations
     */
    async getAll(slug: string) {
        try {
            const rows = await this.dynamicService.getAllWithRelations(slug);
            return rows.map((row: any) => row.toJSON());
        } catch (error: any) {
            throw new BadRequestException(error.message);
        }
    }

    /**
     * Get one row by ID
     */
    async getOne(slug: string, id: number) {
        try {
            const model = await this.dynamicService.getModel(slug);
            const includes = Object.values(model.associations || {});
            const row = await model.findByPk(id, { include: includes });
            if (!row) throw new BadRequestException(`${slug} with ID ${id} not found`);
            return row.toJSON();
        } catch (error: any) {
            throw new BadRequestException(error.message);
        }
    }

    /**
     * Create a new row
     */
    async create(slug: string, data: Record<string, any>) {
        try {
            const model = await this.dynamicService.getModel(slug);
            const row = await model.create(data);
            return row.toJSON();
        } catch (error: any) {
            throw new BadRequestException(error.message);
        }
    }

    /**
     * Update a row by ID
     */
    async update(slug: string, id: number, data: Record<string, any>) {
        try {
            const model = await this.dynamicService.getModel(slug);
            const row = await model.findByPk(id);
            if (!row) throw new BadRequestException(`${slug} with ID ${id} not found`);
            const updated = await row.update(data);
            return updated.toJSON();
        } catch (error: any) {
            throw new BadRequestException(error.message);
        }
    }

    /**
     * Delete a row by ID
     */
    async delete(slug: string, id: number) {
        try {
            const model = await this.dynamicService.getModel(slug);
            const row = await model.findByPk(id);
            if (!row) throw new BadRequestException(`${slug} with ID ${id} not found`);
            await row.destroy();
            return { message: `${slug} with ID ${id} deleted successfully` };
        } catch (error: any) {
            throw new BadRequestException(error.message);
        }
    }
}