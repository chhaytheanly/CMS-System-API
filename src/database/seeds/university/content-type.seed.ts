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
    // =======> Table for University Management System <========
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
        name: 'Event',
        table_name: 'events',
        slug: 'event',
        description: 'Content type for events and announcements.',
        created_by: 1,
    },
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
        name: 'Category',
        table_name: 'categories',
        slug: 'category',
        description: 'Content Type for Categories',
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

    // News & Feature News (ensure both exist and slugs match other seeders)
    {
        name: 'News',
        table_name: 'news',
        slug: 'news',
        description: 'Content Type for News and Articles',
        created_by: 1,
    },
    {
        name: 'Feature News',
        table_name: 'feature_news',
        slug: 'feature_news',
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
    {
        name: 'Project',
        table_name: 'projects',
        slug: 'project',
        description: 'Content Type for Academic Projects',
        created_by: 1,
    },
    {
        name: 'Academic Calendar',
        table_name: 'academic_calendar',
        slug: 'academic_calendar',
        description: 'Content Type for Academic Calendar Events',
        created_by: 1,
    },
    {
        name: 'Alumni',
        table_name: 'alumni',
        slug: 'alumni',
        description: 'Content Type for University Alumni',
        created_by: 1,
    },
    {
        name: 'Trustee',
        table_name: 'trustees',
        slug: 'trustee',
        description: 'Content Type for University Trustees',
        created_by: 1,
    },
    {
        name: 'Trustee',
        table_name: 'trustees',
        slug: 'trustee',
        description: 'Content Type for University Trustees',
        created_by: 1,
    },
    {
        name: 'Outstanding Student',
        table_name: 'outstanding_students',
        slug: 'outstanding_student',
        description: 'Content Type for Outstanding Students',
        created_by: 1,
    },
    {
        name: 'Ongoing Project',
        table_name: 'ongoing_projects',
        slug: 'ongoing_project',
        description: 'Content Type for Ongoing Projects',
        created_by: 1,
    },
    {
        name: 'Navigation Menu',
        table_name: 'navigations',
        slug: 'navigation',
        description: 'Content Type for Navigation Menu Items',
        created_by: 1,
    },
    {
        name: 'Partner',
        table_name: 'partners',
        slug: 'partner',
        description: 'Content Type for University Partners',
        created_by: 1,
    }
];