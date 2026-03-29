import { ContentFieldUniversitySeeder } from "./content-field.seed";
import ContentTypeSeeder from "./content-type.seed";
import { FieldTypeSeeder } from "./field-type.seed";
import { DynamicModelService } from "@/app/common/services/dynamic_model";
import { UniversityDataSeeder } from "./university-data.seed";

export class UniversitySeeder {
  public static async seed(sequelize) {
    try {
      await FieldTypeSeeder.seed();
      await ContentTypeSeeder.seed();
      await ContentFieldUniversitySeeder.seed(sequelize);
      
      // ====== Dynamically load models to ensure tables are created ======>

      const dynamicService = new DynamicModelService("cms_system_seeder");
      await dynamicService.getModel("course");
      await dynamicService.getModel("category");
      await dynamicService.getModel("faculty");
      await dynamicService.getModel("student");
      await dynamicService.getModel("event");
      await dynamicService.getModel("outstanding_student");
      await dynamicService.getModel("trustee");
      await dynamicService.getModel("ongoing_project");
      await dynamicService.getModel("navigation");

      // ====== Insert some mock data ======>
      await UniversityDataSeeder.seed(sequelize);

      console.log('\x1b[32m%s\x1b[0m', 'University seeding completed successfully.');
    } catch (error) {
      console.error('University seeding failed:', error);
    }
  }
}
