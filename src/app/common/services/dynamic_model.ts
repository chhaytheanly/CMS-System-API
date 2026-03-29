import { BadRequestException, Injectable } from "@nestjs/common";
import { DataTypes, Sequelize, where } from "sequelize";
import { Op } from "sequelize";
import sequelizeConfig from "@/config/sequelize.config";
import ContentType from "@/app/models/cms/content/content-type.model";
import ContentField from "@/app/models/cms/content/content-field.model";
import FieldType from "@/app/models/cms/content/field-type.model";
import { getSequelizeType } from "../../shared/enums/sequelize-data-type.enum";
import { RelationshipType } from "@/app/shared/enums/relationship.enum";

@Injectable()
export class DynamicModelService {
    private readonly sequelize = new Sequelize(sequelizeConfig);
    private readonly schema: string;

    constructor(schema = "cms_system_seeder") {
        this.schema = schema;
    }

    // ----------------------------
    // Public API
    // ----------------------------

    async getModel(slug: string) {
        return this._loadModel(slug, { sync: true });
    }

    async getModelSeeder(slug: string) {
        return this._loadModel(slug, { sync: true, castBigInt: true });
    }

    async getAllWithRelations(slug: string) {
        const model = await this.getModel(slug);
        const includes = Object.values(model.associations).map(a => ({ model: a.target, as: a.as }));
        return model.findAll({ include: includes });
    }

    async printModelInfo(slug: string, includeData = false) {
        const model = await this.getModel(slug);
        console.log("=== Model Info ===");
        console.log("Model Name:", model.name);
        console.log("Table Name:", model.tableName);
        console.log("Columns:", model.rawAttributes);

        if (includeData) {
            const rows = await model.findAll();
            console.log("=== Table Data ===", rows.map(r => r.toJSON()));
        }
    }

    // ----------------------------
    // Core private helpers
    // ----------------------------

    private async _loadModel(slug: string, opts: { sync?: boolean; castBigInt?: boolean }) {
        try {
            const contentType = await ContentType.findOne({
                where: { [Op.or]: { slug, table_name: slug } },
                include: [{ model: ContentField, include: [FieldType] }],
            });
            if (!contentType) throw new BadRequestException(`ContentType "${slug}" not found`);

            const { attributes, associations } = await this._buildAttributesAndAssociations(contentType);

            const modelName = contentType.table_name;
            if (this.sequelize.isDefined(modelName)) {
                return this.sequelize.model(modelName);
            }

            const DynamicModel = this.sequelize.define(
                modelName,
                { id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true }, ...attributes },
                { tableName: modelName, schema: this.schema, timestamps: true }
            );

            await this._setupAssociations(DynamicModel, associations);

            if (opts.castBigInt) await this._castBigIntColumns(modelName, attributes);
            if (opts.sync) await DynamicModel.sync({ alter: true });

            console.log(DynamicModel)

            return DynamicModel;
        } catch (error: any) {
            console.error(error);
            throw new BadRequestException(error.message);
        }
    }

    private async _buildAttributesAndAssociations(contentType: ContentType) {
        const attributes: Record<string, any> = {};
        const associations: Record<string, any> = {};

        for (const field of contentType.fields) {
            if (field.is_relation && field.relation_target) {
                const alias = field.name.replace(/_id$/, "");
                attributes[field.name] = { type: DataTypes.BIGINT, allowNull: !field.is_required };
                associations[alias] = {
                    target: field.relation_target,
                    type: (field.relation_type as RelationshipType) || RelationshipType.MANY_TO_ONE,
                    foreignKey: field.name,
                    alias: alias,
                };
                continue;
            }

            attributes[field.name] = {
                type: getSequelizeType(field),
                allowNull: !field.is_required,
                ...(field.is_required ? {} : { defaultValue: field.default_value ?? null }),
                is_exposed: field.is_exposed,        // <-- attach here
                is_filterable: field.is_filterable,  // optional
                is_searchable: field.is_searchable,  // optional
                is_sortable: field.is_sortable       // optional
            };
        }

        return { attributes, associations };
    }

    private async _setupAssociations(DynamicModel: any, associations: Record<string, any>) {
        for (const [fieldName, assoc] of Object.entries(associations)) {
            try {
                let TargetModel: any;
                if (assoc.type === RelationshipType.SELF) {
                    DynamicModel.hasMany(DynamicModel, { foreignKey: assoc.foreignKey, as: "children" });
                    DynamicModel.belongsTo(DynamicModel, { foreignKey: assoc.foreignKey, as: "parent" });
                    continue;
                }

                try {
                    TargetModel = this.sequelize.model(assoc.target);
                } catch {
                    TargetModel = await this.getModel(assoc.target);
                }

                const alias = assoc.alias || fieldName;
                switch (assoc.type) {
                    case RelationshipType.ONE_TO_ONE:
                        DynamicModel.hasOne(TargetModel, { foreignKey: assoc.foreignKey, as: alias });
                        break;
                    case RelationshipType.ONE_TO_MANY:
                        DynamicModel.hasMany(TargetModel, { foreignKey: assoc.foreignKey, as: alias });
                        break;
                    case RelationshipType.MANY_TO_ONE:
                        DynamicModel.belongsTo(TargetModel, { foreignKey: assoc.foreignKey, as: alias });
                        break;
                    case RelationshipType.MANY_TO_MANY:
                        DynamicModel.belongsToMany(TargetModel, {
                            through: `${DynamicModel.name}_${assoc.target}`,
                            foreignKey: assoc.foreignKey,
                            as: alias,
                        });
                        break;
                    default:
                        DynamicModel.belongsTo(TargetModel, { foreignKey: assoc.foreignKey, as: alias });
                        break;
                }
            } catch (err) {
                console.warn(`⚠️ Failed to add association for field "${fieldName}":`, err.message);
            }
        }
    }

    private async _castBigIntColumns(modelName: string, attributes: Record<string, any>) {
        await Promise.all(
            Object.entries(attributes).map(async ([colName, colAttr]: [string, any]) => {
                try {
                    const [[columnInfo]]: any = await this.sequelize.query(
                        `SELECT column_name, data_type FROM information_schema.columns
                         WHERE table_schema = '${this.schema}'
                           AND table_name = '${modelName}'
                           AND column_name = '${colName}';`
                    );

                    if (columnInfo && colAttr.type.key === "BIGINT" && columnInfo.data_type !== "bigint") {
                        await this.sequelize.query(`
                            ALTER TABLE "${this.schema}"."${modelName}"
                            ALTER COLUMN "${colName}" TYPE BIGINT USING "${colName}"::BIGINT;
                        `);
                    }
                } catch (err) {
                    console.warn(`⚠️ Cannot cast column "${colName}":`, err.message);
                }
            })
        );
    }
}