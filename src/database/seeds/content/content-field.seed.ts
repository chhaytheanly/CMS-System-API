import { Logger } from '@nestjs/common';
import ContentField from '@/app/models/cms/content/content-field.model';
import ContentType from '@/app/models/cms/content/content-type.model';
import FieldType from '@/app/models/cms/content/field-type.model';
import { Sequelize } from 'sequelize-typescript';
import { generateContentTable } from '@/app/shared/utils/helper';
import { get } from 'http';

export class ContentFieldSeeder {
  private static logger = new Logger(ContentFieldSeeder.name);

  public static async seed(sequelize: Sequelize) {
    try {
      await this.seedContentFields();
      this.logger.log('✅ Seeding Content Fields completed successfully.');

      // Generate all dynamic tables after seeding fields
      await this.generateAllTables(sequelize);
    } catch (error) {
      this.logger.error('❌ Seeding Content Fields failed:', error);
    }
  }

  private static async seedContentFields() {
    const contentTypes = await ContentType.findAll();
    const fieldTypes = await FieldType.findAll();

    const data: Partial<ContentField>[] = [];

    for (const ct of contentTypes) {
      const getFieldTypeId = (name: string) => fieldTypes.find(f => f.name === name)?.id;

      switch (ct.slug) {
        // --- USERS & PROFILE (1:1) ---
        case 'user':
          data.push(
            { content_type_id: ct.id, name: 'username', field_type_id: getFieldTypeId('string'), is_required: true, length: 100 },
            { content_type_id: ct.id, name: 'email', field_type_id: getFieldTypeId('string'), is_required: true, length: 150 },
            { content_type_id: ct.id, name: 'password', field_type_id: getFieldTypeId('string'), is_required: true, length: 200, is_exposed: false },
            { content_type_id: ct.id, name: 'is_active', field_type_id: getFieldTypeId('boolean'), is_required: true, is_filterable: true }
          );
          break;

        case 'profile':
          data.push(
            { content_type_id: ct.id, name: 'user_id', field_type_id: getFieldTypeId('relation'), is_required: true, is_relation: true, relation_target: 'users', relation_type: '1:1' },
            { content_type_id: ct.id, name: 'bio', field_type_id: getFieldTypeId('text') }
          );
          break;

        // --- BLOGS (N:1 with users) ---
        case 'blog':
          data.push(
            { content_type_id: ct.id, name: 'author_id', field_type_id: getFieldTypeId('bigint'), is_required: true, is_relation: true, relation_target: 'users', relation_type: 'N:1' },
            { content_type_id: ct.id, name: 'title', field_type_id: getFieldTypeId('string'), is_required: true, length: 200 },
            { content_type_id: ct.id, name: 'body', field_type_id: getFieldTypeId('text'), is_required: true },
            { content_type_id: ct.id, name: 'status', field_type_id: getFieldTypeId('enum'), is_required: true, options: ['draft', 'published', 'archived'], is_filterable: true },
            { content_type_id: ct.id, name: 'published_at', field_type_id: getFieldTypeId('date') } // Use 'date' from small_data
          );
          break;
          
        // --- COMMENTS (Polymorphic) ---
        case 'comment':
          data.push(
            { content_type_id: ct.id, name: 'content', field_type_id: getFieldTypeId('text'), is_required: true },
            { content_type_id: ct.id, name: 'user_id', field_type_id: getFieldTypeId('bigint'), is_required: true, is_relation: true, relation_target: 'users', relation_type: 'N:1' },
            { content_type_id: ct.id, name: 'target_type', field_type_id: getFieldTypeId('string'), is_required: true } // stores 'blog' or 'product'
          );
          break;
        // --- Course ---
        case 'course':
          data.push(
            { content_type_id: ct.id, name: 'title', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'year', field_type_id: getFieldTypeId('bigint'), is_required: true },
            { content_type_id: ct.id, name: 'specialist', field_type_id: getFieldTypeId('enum'), is_required: true, options: ['data science','financial engineering'], is_filterable: true},
            { content_type_id: ct.id, name: 'credit', field_type_id: getFieldTypeId('bigint'), is_required: true},
            { content_type_id: ct.id, name: 'code_name', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'semester', field_type_id: getFieldTypeId('enum'), is_required: true, options: ['1', '2'], is_filterable: true},
          );
          break;

          case 'course_categories': // Junction table for Course & Category (Many-to-Many)
          data.push(
            { content_type_id: ct.id, name: 'course_id', field_type_id: getFieldTypeId('bigint'), is_required: true, is_relation: true, relation_target: 'courses', relation_type: 'N:1' },
            { content_type_id: ct.id, name: 'category_id', field_type_id: getFieldTypeId('bigint'), is_required: true, is_relation: true, relation_target: 'categories', relation_type: 'N:1' }
          );
          break;

        // --- Faculty --- (1:1) Profile, TODO: relation with courses (N:M)
        case 'faculty':
          data.push(
            { content_type_id: ct.id, name: 'name', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'role', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'description', field_type_id: getFieldTypeId('text'), is_required: false},
            { content_type_id: ct.id, name: 'education', field_type_id: getFieldTypeId('text'), is_required: true},
            { content_type_id: ct.id, name: 'research_interests', field_type_id: getFieldTypeId('text'), is_required: false},
            { content_type_id: ct.id, name: 'email', field_type_id: getFieldTypeId('string'), is_required: true, length: 200},
            { content_type_id: ct.id, name: 'phone', field_type_id: getFieldTypeId('string'), is_required: false},
            { content_type_id: ct.id, name: 'office', field_type_id: getFieldTypeId('string'), is_required: false},
            { content_type_id: ct.id, name: 'photo', field_type_id: getFieldTypeId('string'), is_required: false}
          );
          break;

        // --- Student abroad --- (1:1) 
        case 'student':
          data.push(
            { content_type_id: ct.id, name: 'name', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'description', field_type_id: getFieldTypeId('text'), is_required: false},
            { content_type_id: ct.id, name: 'major', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'year', field_type_id: getFieldTypeId('bigint'), is_required: true},
            { content_type_id: ct.id, name: 'interest_research', field_type_id: getFieldTypeId('text'), is_required: false},
            { content_type_id: ct.id, name: 'achievements', field_type_id: getFieldTypeId('text'), is_required: false},
            { content_type_id: ct.id, name: 'photo', field_type_id: getFieldTypeId('string'), is_required: true},
          );
          break;
        
        // --- Event --- (N:1 with users)
        case 'event':
          data.push(
            { content_type_id: ct.id, name: 'title', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'description', field_type_id: getFieldTypeId('text'), is_required: true},
            { content_type_id: ct.id, name: 'event_date', field_type_id: getFieldTypeId('date'), is_required: true},
            { content_type_id: ct.id, name: 'location', field_type_id: getFieldTypeId('string'), is_required: false},
            { content_type_id: ct.id, name: 'is_virtual', field_type_id: getFieldTypeId('enum'), is_required: true, options: ['upcoming', 'past'], is_filterable: true},
            { content_type_id: ct.id, name: 'photo', field_type_id: getFieldTypeId('string'), is_required: false}
          );
          break;
        
        // --- News & Feature News --- (N:1 with users)
        case 'news':
          data.push(
            { content_type_id: ct.id, name: 'title', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'description', field_type_id: getFieldTypeId('text'),is_required: true},
            { content_type_id: ct.id, name: 'published_date', field_type_id: getFieldTypeId('date'), is_required: true},
            { content_type_id: ct.id, name: 'author', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'photo', field_type_id: getFieldTypeId('string'), is_required: true}
          );
          break;

        // --- The important news that should be displayed on the homepage --- (N:1 with users)
        case 'feature_news':
          data.push(
            { content_type_id: ct.id, name: 'title', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'description', field_type_id: getFieldTypeId('text'),is_required: true},
            { content_type_id: ct.id, name: 'published_date', field_type_id: getFieldTypeId('date'), is_required: true},
            { content_type_id: ct.id, name: 'author', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'photo', field_type_id: getFieldTypeId('string'), is_required: true}
          );
          break;

        // --- Award --- (N:1 with users)
        case 'award':
          data.push(
            { content_type_id: ct.id, name: 'title', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'description', field_type_id: getFieldTypeId('text'), is_required: true},
            { content_type_id: ct.id, name: 'image', field_type_id: getFieldTypeId('string'), is_required: true},
          );
          break;
      }
    }

    // Bulk insert fields
    await ContentField.bulkCreate(data, {
      ignoreDuplicates: true,
      returning: true,
    });
  }

  private static async generateAllTables(sequelize: Sequelize) {
    this.logger.log('Starting dynamic content table creation...');
    const contentTypes = await ContentType.findAll();

    for (const type of contentTypes) {
      await generateContentTable(sequelize, type, 'system_seeder');
      this.logger.log(`✅ Table "${type.table_name}" created/updated successfully.`);
    }
  }
}