import { DynamicModelService } from "@/app/common/services/dynamic_model";
import { ContentFieldSeeder } from "./content-field.seed";
import ContentTypeSeeder from "./content-type.seed";
import { MockDataService } from "./data-table.seed";
import { FieldTypeSeeder } from "./field-type.seed";


export class CMS2Seeder {
  public static async seed(sequelize) {
    try {
      await FieldTypeSeeder.seed();
      await ContentTypeSeeder.seed();
      await ContentFieldSeeder.seed(sequelize);

      // Seed all tables with relationships
      const dynamicService = new DynamicModelService();
      const mockService = new MockDataService(dynamicService);
      await mockService.seedAll();

      console.log('\x1b[32m%s\x1b[0m', 'CMS seeding completed successfully.');
    } catch (error) {
      console.error('CMS seeding failed:', error);
    }
  }
}
