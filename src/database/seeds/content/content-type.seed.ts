import ContentType from '@/app/models/cms/content/content-type.model';

export class ContentTypeSeeder {
  public static async seed() {
    try {
      await this.seedContentTypes();
      console.log('\x1b[32m%s\x1b[0m', '✅ Seeding Content Types completed successfully.');
    } catch (error) {
      console.error('❌ Seeding Content Types failed:', error);
    }
  }

  private static async seedContentTypes() {
    await ContentType.bulkCreate(data, {
      ignoreDuplicates: true,
      returning: true,
    });
  }
}

export default ContentTypeSeeder;

const data = [
  {
    name: 'User',
    table_name: 'users',
    slug: 'user',
    description: 'System users',
    created_by: 1
  },
  { 
    name: 'Profile', 
    table_name: 'profiles', 
    slug: 'profile', 
    description: 'User profiles', 
    created_by: 1 
  },
  {
    name: 'Blog',
    table_name: 'blogs',
    slug: 'blog',
    description: 'Content type for blog posts.',
    created_by: 1,
  },
  {
    name: 'Product',
    table_name: 'products',
    slug: 'product',
    description: 'Content type for products in the store.',
    created_by: 1,
  },
  { 
    name: 'Category', 
    table_name: 'categories', 
    slug: 'category', 
    description: 'Product or blog categories', 
    created_by: 1 
  },
  { 
    name: 'ProductCategory', 
    table_name: 'product_categories', 
    slug: 'product_category', 
    description: 'Junction table for products & categories', 
    created_by: 1 
  },
  { 
    name: 'Comment', 
    table_name: 'comments', 
    slug: 'comment', 
    description: 'Comments (polymorphic)', 
    created_by: 1 
  },
  {
    name: 'News',
    table_name: 'news',
    slug: 'news',
    description: 'Content type for news articles.',
    created_by: 1,
  },
  {
    name: 'Page',
    table_name: 'pages',
    slug: 'page',
    description: 'Content type for static pages.',
    created_by: 1,
  },
  {
    name: 'Event',
    table_name: 'events',
    slug: 'event',
    description: 'Content type for events and announcements.',
    created_by: 1,
  },

// =======> Table for University Management System <========

  {
    name: 'Faculty',
    table_name: 'faculties',
    slug: 'faculty',
    description: 'Content Type For Academic Faculties',
    created_by: 1,
  },
  {
    name: 'Course',
    table_name: 'courses',
    slug: 'course',
    description: 'Content Type for Academic Courses',
    created_by: 1,
  },
  {
    name: 'Course Category',
    table_name: 'course_categories',
    slug: 'course_category',
    description: 'Content Type for Course Categories',
    created_by: 1,
  },
  {
    name: 'Student Abroad',
    table_name: 'students_abroad',
    slug: 'student',
    description: 'Content Type for Students Studying Abroad',
    created_by: 1,
  },
  {
    name: 'Feature News',
    table_name: 'feature_news',
    slug: 'feature_new',
    description: 'Content Type for Featured News Articles',
    created_by: 1,
  },
  {
    name: 'Award',
    table_name: 'awards',
    slug: 'award',
    description: 'Content Type for Awards and Recognitions',
    created_by: 1,
  },
];