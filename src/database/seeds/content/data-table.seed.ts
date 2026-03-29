import { DynamicModelService } from "@/app/common/services/dynamic_model";
import { faker } from "@faker-js/faker";
import { Logger } from "@nestjs/common";
import { DataTypes, ModelAttributes, Sequelize } from "sequelize";
import ContentType from "@/app/models/cms/content/content-type.model";
import ContentField from "@/app/models/cms/content/content-field.model";
import FieldType from "@/app/models/cms/content/field-type.model";

export class MockDataService {
    private logger = new Logger(MockDataService.name);
    private dynamicService: DynamicModelService;
    private seededData: Record<string, any[]> = {};

    private fkSlugMap: Record<string, string> = {
        author_id: 'user',
        user_id: 'user',
        category_id: 'category',
        product_id: 'product',
        profile_id: 'profile',
        parent_id: 'category'
    };

    constructor(dynamicService: DynamicModelService) {
        this.dynamicService = dynamicService;
    }

    public async seedAll() {
        console.log('\x1b[32m%s\x1b[0m', 'Seeding Data...');

        // Parent tables first
        await this.generate('user', 30);
        await this.generate('category', 30); // self-relations handled inside

        // Dependent tables
        await this.generate('profile', 5);
        await this.generate('blog', 10);
        await this.generate('news', 5);
        await this.generate('product', 5);
        await this.generate('product_category', 5);
        await this.generate('page', 5);
        await this.generate('event', 3);
        await this.generate('comment', 10);

        this.logger.log('✅ All data seeded successfully.');
    }

    public async generate(slug: string, count = 5) {
        const model = await this.dynamicService.getModelSeeder(slug);
        const fields = Object.entries(model.rawAttributes);
        const rows: Record<string, any>[] = [];

        // Step 1: Create rows with null self-relation FKs
        for (let i = 0; i < count; i++) {
            const row: Record<string, any> = {};

            for (const [name, attr] of fields) {
                if (name === 'id' || name === 'createdAt' || name === 'updatedAt') continue;

                // Skip parent_id initially
                if (name === 'parent_id' && slug === 'category') {
                    row[name] = null;
                    continue;
                }

                if (name.endsWith('_id')) {
                    const targetSlug = this.fkSlugMap[name] || name.replace(/_id$/, '');
                    const parentRows = this.seededData[targetSlug];
                    if (!parentRows || parentRows.length === 0) {
                        row[name] = null;
                        continue;
                    }
                    row[name] = faker.helpers.arrayElement(parentRows).id;
                    continue;
                }

                // Polymorphic (comments)
                if (slug === 'comment' && name === 'target_id') {
                    const targetType = faker.helpers.arrayElement(['blog', 'product']);
                    const parentRows = this.seededData[targetType];
                    if (parentRows && parentRows.length > 0) {
                        row['target_type'] = targetType;
                        row[name] = faker.helpers.arrayElement(parentRows).id;
                        continue;
                    }
                }

                const typeKey = (attr.type as any).key;
                if (/STRING|TEXT|CHAR/.test(typeKey)) row[name] = faker.lorem.words(3);
                else if (/INTEGER|BIGINT|DECIMAL|NUMERIC/.test(typeKey)) row[name] = faker.number.int({ min: 1, max: 100 });
                else if (/BOOLEAN/.test(typeKey)) row[name] = faker.datatype.boolean();
                else if (/DATE|TIMESTAMP/.test(typeKey)) row[name] = faker.date.recent();
                else if (/ENUM/.test(typeKey)) row[name] = faker.helpers.arrayElement((attr.type as any).values);
                else row[name] = null;
            }

            rows.push(row);
        }

        const createdRows = await model.bulkCreate(rows);
        this.seededData[slug] = createdRows.map(r => r.toJSON());

        // Step 2: Assign parent_id for categories
        if (slug === 'category') {
            for (const row of this.seededData[slug]) {
                if (Math.random() > 0.5) {
                    const possibleParents = this.seededData[slug].filter(r => r.id !== row.id);
                    if (possibleParents.length > 0) {
                        const parent = faker.helpers.arrayElement(possibleParents);
                        await model.update({ parent_id: parent.id }, { where: { id: row.id } });
                        row.parent_id = parent.id;
                    }
                }
            }
        }

        this.logger.log(`✅ Seeded ${createdRows.length} rows for "${slug}"`);
        return createdRows;
    }
}