import { Logger } from '@nestjs/common';
import ContentField from '@/app/models/cms/content/content-field.model';
import ContentType from '@/app/models/cms/content/content-type.model';
import FieldType from '@/app/models/cms/content/field-type.model';
import { Sequelize } from 'sequelize-typescript';
import { generateContentTable } from '@/app/shared/utils/helper';
import { get } from 'http';
import { da } from '@faker-js/faker/.';

export class ContentFieldUniversitySeeder {
  private static logger = new Logger(ContentFieldUniversitySeeder.name);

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

        // ---- Navigation Menu ----
        case 'navigation':
          data.push(
            { content_type_id: ct.id, name: 'name', field_type_id: getFieldTypeId('string'), is_required: true , is_localized: true },
            { content_type_id: ct.id, name: 'url', field_type_id: getFieldTypeId('string'), is_required: true, is_localized: true },
            { content_type_id: ct.id, name: 'parent', field_type_id: getFieldTypeId('string'), is_required: false, is_localized: true },
            { content_type_id: ct.id, name: 'order', field_type_id: getFieldTypeId('integer'), is_required: false, is_localized: true }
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

        // --- Category ---
        case 'category':
          data.push(
            { content_type_id: ct.id, name: 'name', field_type_id: getFieldTypeId('string'), is_required: true, length: 150, is_filterable: true },
            { content_type_id: ct.id, name: 'slug', field_type_id: getFieldTypeId('string'), is_required: true },
            { content_type_id: ct.id, name: 'description', field_type_id: getFieldTypeId('text'), is_required: false },
            { content_type_id: ct.id, name: 'parent_id', field_type_id: getFieldTypeId('bigint'), is_required: false, is_relation: true, relation_target: 'categories', relation_type: 'N:1' }
          );
          break;

          case 'course_categories': // Junction table for Course & Category (Many-to-Many)
          data.push(
            { content_type_id: ct.id, name: 'course_id', field_type_id: getFieldTypeId('bigint'), is_required: false, is_relation: true, relation_target: 'courses', relation_type: 'N:1' },
            { content_type_id: ct.id, name: 'category_id', field_type_id: getFieldTypeId('bigint'), is_required: false, is_relation: true, relation_target: 'categories', relation_type: 'N:1' }
          );
          break;
      
        // --- Faculty --- ( TODO: 1:N with courses, 1:N with users as faculty members)
        case 'faculty':
          data.push(
            // Localized fields (support en/kh)clear
            { content_type_id: ct.id, name: 'name', field_type_id: getFieldTypeId('string'), is_required: true, is_localized: true },
            { content_type_id: ct.id, name: 'role', field_type_id: getFieldTypeId('string'), is_required: true, is_localized: true },
            { content_type_id: ct.id, name: 'description', field_type_id: getFieldTypeId('text'), is_required: false, is_localized: true },
            { content_type_id: ct.id, name: 'education', field_type_id: getFieldTypeId('text'), is_required: true, is_localized: true },
            { content_type_id: ct.id, name: 'research_interests', field_type_id: getFieldTypeId('text'), is_required: false, is_localized: true },
            { content_type_id: ct.id, name: 'office', field_type_id: getFieldTypeId('string'), is_required: false, is_localized: true },

            // Non-localized fields (single value only)
            { content_type_id: ct.id, name: 'email', field_type_id: getFieldTypeId('string'), is_required: true, length: 200, is_exposed: true },
            { content_type_id: ct.id, name: 'phone', field_type_id: getFieldTypeId('string'), is_required: false },
            { content_type_id: ct.id, name: 'photo', field_type_id: getFieldTypeId('string'), is_required: false }
          );
          break;

        // --- Case Trustee --- (1:1)
        case 'trustee':
          data.push(
            // Localized fields (support en/kh)
            { content_type_id: ct.id, name: 'name',field_type_id: getFieldTypeId('string'), is_required: true, is_localized: true },
            { content_type_id: ct.id, name: 'title', field_type_id: getFieldTypeId('string'), is_required: true, is_localized: true },
            { content_type_id: ct.id, name: 'quote', field_type_id: getFieldTypeId('text'), is_required: false, is_localized: true},

            // Non-localized fields
            { content_type_id: ct.id, name: 'image', field_type_id: getFieldTypeId('string'), is_required: false }
          );
          break;
        
        // --- Outstanding Student --- (1:1)
        case 'outstanding_student':
          data.push(
            // Localized simple string fields
            { content_type_id: ct.id, name: 'title', field_type_id: getFieldTypeId('string'), is_required: true, is_localized: true },
            { content_type_id: ct.id, name: 'name', field_type_id: getFieldTypeId('string'), is_required: true, is_localized: true },
            { content_type_id: ct.id, name: 'major', field_type_id: getFieldTypeId('string'), is_required: true, is_localized: true },
            { content_type_id: ct.id, name: 'description', field_type_id: getFieldTypeId('text'), is_required: false, is_localized: true },

            // Non-localized fields
            { content_type_id: ct.id, name: 'graduation', field_type_id: getFieldTypeId('string'),is_required: true},
            { content_type_id: ct.id, name: 'imagepath', field_type_id: getFieldTypeId('string'), is_required: false},

            // Localized array fields (stored as JSONB)
            { content_type_id: ct.id, name: 'awards', field_type_id: getFieldTypeId('text'), is_required: false, is_localized: true },
            { content_type_id: ct.id, name: 'research_interests', field_type_id: getFieldTypeId('text'), is_required: false, is_localized: true },
          );
          break;

        // --- Event --- (N:1 with users)
        // case 'event':
        //   data.push(
        //     { content_type_id: ct.id, name: 'title', field_type_id: getFieldTypeId('string'), is_required: true},
        //     { content_type_id: ct.id, name: 'description', field_type_id: getFieldTypeId('text'), is_required: true},
        //     { content_type_id: ct.id, name: 'event_date', field_type_id: getFieldTypeId('date'), is_required: true},
        //     { content_type_id: ct.id, name: 'location', field_type_id: getFieldTypeId('string'), is_required: false},
        //     { content_type_id: ct.id, name: 'is_virtual', field_type_id: getFieldTypeId('enum'), is_required: true, options: ['upcoming', 'past'], is_filterable: true},
        //     { content_type_id: ct.id, name: 'photo', field_type_id: getFieldTypeId('string'), is_required: false}
        //   );
        //   break;
        
        // --- News & Feature News --- (N:1 with users)
        case 'news':
          data.push(
            { content_type_id: ct.id, name: 'title', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'description', field_type_id: getFieldTypeId('text'),is_required: true},
            { content_type_id: ct.id, name: 'published_date', field_type_id: getFieldTypeId('date'), is_required: true},
            { content_type_id: ct.id, name: 'author', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'photo', field_type_id: getFieldTypeId('string'), is_required: false}
          );
          break;

        // --- The important news that should be displayed on the homepage --- (N:1 with users)
        case 'feature_news':
          data.push(
            { content_type_id: ct.id, name: 'title', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'description', field_type_id: getFieldTypeId('text'),is_required: true},
            { content_type_id: ct.id, name: 'published_date', field_type_id: getFieldTypeId('date'), is_required: true},
            { content_type_id: ct.id, name: 'author', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'photo', field_type_id: getFieldTypeId('string'), is_required: false}
          );
          break;

        // --- Award --- (N:1 with users)
        case 'award':
          data.push(
            { content_type_id: ct.id, name: 'title', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'description', field_type_id: getFieldTypeId('text'), is_required: true},
            { content_type_id: ct.id, name: 'image', field_type_id: getFieldTypeId('string'), is_required: false},
          );
          break;
      
        // --- Ongoing Project --- (N:1 with admin)
        case 'ongoing_project':
          data.push(
            // Localized fields
            { content_type_id: ct.id, name: 'title', field_type_id: getFieldTypeId('string'), is_required: true, is_localized: true },
            { content_type_id: ct.id, name: 'duration', field_type_id: getFieldTypeId('string'), is_required: true, is_localized: true },
            { content_type_id: ct.id, name: 'partner', field_type_id: getFieldTypeId('string'), is_required: false, is_localized: true },
            { content_type_id: ct.id, name: 'funding', field_type_id: getFieldTypeId('string'), is_required: false, is_localized: true },
            { content_type_id: ct.id, name: 'students', field_type_id: getFieldTypeId('string'), is_required: false, is_localized: true },
            { content_type_id: ct.id, name: 'description', field_type_id: getFieldTypeId('text'), is_required: false, is_localized: true },

            // Localized array: investigators (stored as JSONB)
            { content_type_id: ct.id, name: 'investigators', field_type_id: getFieldTypeId('text'), is_required: false, is_localized: true }
          );
          break;
            
        // --- Project --- (N:1 with users)
        case 'project':
          data.push(
            { content_type_id: ct.id, name: 'title', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'timeline', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'partner', field_type_id: getFieldTypeId('text'), is_required: false},
            { content_type_id: ct.id, name: 'funding', field_type_id: getFieldTypeId('string'), is_required: false},
            { content_type_id: ct.id, name: 'team', field_type_id: getFieldTypeId('text'), is_required: false},
            { content_type_id: ct.id, name: 'description', field_type_id: getFieldTypeId('text'), is_required: false},
            { content_type_id: ct.id, name: 'focus_areas', field_type_id: getFieldTypeId('text'), is_required: false},
            { content_type_id: ct.id, name: 'componenet_research', field_type_id: getFieldTypeId('text'), is_required: false},
            { content_type_id: ct.id, name: 'impact', field_type_id: getFieldTypeId('text'), is_required: false},
            { content_type_id: ct.id, name: 'future_works', field_type_id: getFieldTypeId('text'), is_required: false},
            { content_type_id: ct.id, name: 'report_pdf', field_type_id: getFieldTypeId('string'), is_required: false},
          );
          break;

        // --- Academic Calendar --- (N:1 with Admin)
        case 'academic_calendar':
          data.push(
            { content_type_id: ct.id, name: 'title', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'start_date', field_type_id: getFieldTypeId('date'), is_required: true},
            { content_type_id: ct.id, name: 'end_date', field_type_id: getFieldTypeId('date'), is_required: true},
            { content_type_id: ct.id, name: 'event', field_type_id: getFieldTypeId('enum'), is_required: false, options: ['event', 'holiday']},
            { content_type_id: ct.id, name: 'pdf', field_type_id: getFieldTypeId('string'), is_required: false},
          );
          break;

        // --- Alumni --- (N:1 with users)
        case 'alumni':
          data.push(
            { content_type_id: ct.id, name: 'name', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'graduation_year', field_type_id: getFieldTypeId('date'), is_required: true},
            { content_type_id: ct.id, name: 'degree', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'email', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'current_position', field_type_id: getFieldTypeId('string'), is_required: false},
            { content_type_id: ct.id, name: 'description', field_type_id: getFieldTypeId('text'), is_required: true}
          )
          break;

        // ---- Event & Event Categories (Many-to-Many with categories)

        case 'event':
          data.push(
            { content_type_id: ct.id, name: 'title', field_type_id: getFieldTypeId('string'), is_required:true, is_localized: true},
            { content_type_id: ct.id, name: 'preview', field_type_id: getFieldTypeId('string'), is_required: false, is_localized: true},
            { content_type_id: ct.id, name: 'description', field_type_id: getFieldTypeId('text'), is_required: true, is_localized: true},
            { content_type_id: ct.id, name: 'published_by', field_type_id: getFieldTypeId('string'), is_required: true, is_localized: true},
            { content_type_id: ct.id, name: 'published_date', field_type_id: getFieldTypeId('date'), is_required: true},
            { content_type_id: ct.id, name: 'location', field_type_id: getFieldTypeId('string'), is_required: true},
            { content_type_id: ct.id, name: 'is_virtual', field_type_id: getFieldTypeId('enum'), is_required: true, options: ['upcoming', 'past'], is_filterable: true},
            { content_type_id: ct.id, name: 'photo', field_type_id: getFieldTypeId('string'), is_required: false },
            { content_type_id: ct.id, name: 'tag', field_type_id: getFieldTypeId('string'), is_required: false, is_localized: true},
            { content_type_id: ct.id, name: 'event_id', field_type_id: getFieldTypeId('bigint'), is_required: true, is_relation: true, relation_target: 'event', relation_type: 'N:1' },
            { content_type_id: ct.id, name: 'event_url', field_type_id: getFieldTypeId('string'), is_required: false }
          )
          break;

        case 'event_categories': // --------- Junction table for Event & Category (Many-to-Many)
          data.push(
            { content_type_id: ct.id, name: 'event_id', field_type_id: getFieldTypeId('bigint'), is_required: true, is_relation: true, relation_target: 'event', relation_type: 'N:1' },
            { content_type_id: ct.id, name: 'category_id', field_type_id: getFieldTypeId('bigint'), is_required: true, is_relation: true, relation_target: 'categories', relation_type: 'N:1'},
          )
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