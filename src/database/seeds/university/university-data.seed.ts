import { DynamicModelService } from "@/app/common/services/dynamic_model";
import { url } from "inspector";

export class UniversityDataSeeder {
  private static dynamicService = new DynamicModelService();

  public static async seed(sequelize) {
    try {
      console.log("\x1b[32m%s\x1b[0m", "Starting University Data Seeder...");

      await this.insertCourses();
      await this.insertCategories();
      await this.insertFaculties();
      await this.insertStudents();
      // await this.insertEvents();
      await this.insertAlumni();
      await this.insertOutstandingStudents();
      await this.insertTrustees();
      await this.insertOngoingProjects();
      await this.insertNavigations();

      console.log("\x1b[32m%s\x1b[0m", "University Data Seeder completed successfully.");
    } catch (error) {
      console.error(" University Data Seeder failed:", error);
    }
  }

  private static async insertCourses() {
    const Course = await this.dynamicService.getModel("courses");
    await Course.bulkCreate(data.course, { ignoreDuplicates: true });
    console.log("\x1b[32m%s\x1b[0m", "✅ Courses seeded");
  }

  private static async insertCategories() {
    const Category = await this.dynamicService.getModel("categories");
    await Category.bulkCreate( data.category, { ignoreDuplicates: true });
    console.log("\x1b[32m%s\x1b[0m", "✅ Categories seeded");
  }

  private static async insertFaculties() {
    const Faculty = await this.dynamicService.getModel("faculties");
    await Faculty.bulkCreate( data.faculty, { ignoreDuplicates: true });
    console.log("\x1b[32m%s\x1b[0m", "✅ Faculties seeded");
  }

  private static async insertStudents() {
    const Student = await this.dynamicService.getModel("students_abroad");
    await Student.bulkCreate( data.student, { ignoreDuplicates: true });
    console.log("\x1b[32m%s\x1b[0m", "✅ Students seeded");
  }

  // private static async insertEvents() {
  //   const Event = await this.dynamicService.getModel("event");
  //   await Event.bulkCreate([], { ignoreDuplicates: true });
  //   console.log("\x1b[32m%s\x1b[0m", "✅ Events seeded");
  // }

  private static async insertAlumni() {
    const Alumni = await this.dynamicService.getModel("alumni");
    await Alumni.bulkCreate([], { ignoreDuplicates: true });
    console.log("\x1b[32m%s\x1b[0m", "✅ Alumni seeded");
  }

  private static async insertOutstandingStudents() {
    const OutstandingStudent = await this.dynamicService.getModel("outstanding_student");
    await OutstandingStudent.bulkCreate(data.outstanding_student, { ignoreDuplicates: true });
    console.log("\x1b[32m%s\x1b[0m", "✅ Outstanding Students seeded");
  }

  private static async insertTrustees() {
    const Trustee = await this.dynamicService.getModel("trustee");
    await Trustee.bulkCreate(data.trustee, { ignoreDuplicates: true });
    console.log("\x1b[32m%s\x1b[0m", "✅ Trustees seeded");
  }

  private static async insertOngoingProjects() {
    const OngoingProject = await this.dynamicService.getModel("ongoing_project");
    await OngoingProject.bulkCreate(data.ongoing_project, { ignoreDuplicates: true });
    console.log("\x1b[32m%s\x1b[0m", "✅ Ongoing Projects seeded");
  }

    private static async insertNavigations() {
    const Navigation = await this.dynamicService.getModel("navigation");
    await Navigation.bulkCreate(data.navigation, { ignoreDuplicates: true });
    console.log("\x1b[32m%s\x1b[0m", "✅ Navigation Items seeded");
  }
  
}


const data = {
  course: [
    { title: "Introduction to Machine Learning", year: 3, specialist: "data science", credit: 3, code_name: "IDS01", semester: "1" },
    { title: "Economics for Engineer", year: 3, specialist: "financial engineering", credit: 3, code_name: "EFE01", semester: "2" },
  ],

  category: [
    { name: "Data Science", slug: "data-science" },
    { name: "Financial Engineering", slug: "financial-engineering" },
  ],
  faculty: [
    { name: "Dr. Jane Doe", role: "Professor", education: "PhD in Data Science", email: "jane.doe@university.com"},
    { name: "Dr. John Smith", role: "Professor", education: "PhD in Financial Engineering", email: "john.smith@university.com" } 
  ],

  student: [
    { name: "Alice Johnson", major: "Data Science", year: 2025, photo: "/images/alice.jpg"},
    { name: "Som ChanSivmey", major: "Computer Science", year: 4, photo: "/images/sivmey.jpg"},
    { name: "Som Chanreaksmey", major: "Cyber Security", year: 4, photo: "/images/reaksmey.jpg"},
  ],

  outstanding_student: [
    {
      title: JSON.stringify({ en: "Outstanding Student 2025", kh: "និស្សិតល្អឆ្នាំ 2025" }),
      name: JSON.stringify({ en: "Luy Lyhor", kh: "លុយ លីហ័រ" }),
      major: JSON.stringify({ en: "Computer Science", kh: "វិទ្យាសាស្ត្រកុំព្យូទ័រ" }),
      description: JSON.stringify({ en: "Lyhor is recognized for exceptional academic performance and contributions to the university community. She excels in machine learning and data visualization.", kh: "លីហ័រ​​គឺជានិស្សិតស្រីដែលមានសមត្ថភាពខ្ពស់ និងបានចូលរួមយ៉ាងសកម្មក្នុងសហគមន៍សាកលវិទ្យាល័យ។ នាងមានជំនាញល្អក្នុងការសិក្សា និងការបង្ហាញទិន្នន័យ។" }),
      graduation: "2025",
      imagepath: "/images/luylyhor.jpg",
      awards: JSON.stringify({ en: ["Dean's List 2024", "Data Hackathon Winner"], kh: ["បញ្ជីនិស្សិតល្អ 2024", "អ្នកឈ្នះការប្រកួត Data Hackathon"] }),
      research_interests: JSON.stringify({ en: ["AI Ethics", "Big Data"], kh: ["សីលធម៌ AI", "ទិន្នន័យធំ"] })
    },
  ],

  trustee: [
    {
      name: JSON.stringify({ en: "Dr. Phauk Sokkhey", kh: "បណ្ខិត​ ភោគ​ សុខខី"}),
      title: JSON.stringify({ en: "Head of Department of Applied Mathematics and Statistics", kh: "ប្រធាននាយកដ្ឋាន គណិតវិទ្យាអនុវត្តន៍ និងស្ថិតិ"}),
      quote: JSON.stringify({ en: "I believe that the greatest gift I can give my students is not just knowledge, but the confidence to seek it for themselves. My goal is to light a spark of curiosity that will guide them long after they leave my classroom.", kh: "ខ្ញុំជឿជាក់ថា អំណោយដ៏អស្ចារ្យបំផុតដែលខ្ញុំអាចផ្តល់ឱ្យនិស្សិតរបស់ខ្ញុំមិនមែនគ្រាន់តែជាដំណឹងទេ ប៉ុន្តែជាការជឿជាក់ក្នុងការស្វែងរកវាដោយខ្លួនឯង។ គោលបំណងរបស់ខ្ញុំគឺដើម្បីបំភ្លឺចិត្តក្មេងៗឲ្យមានចំណង់ចំណូលចិត្ត ដែលនឹងណែនាំពួកគេបន្តិចបន្តួច បន្ទាប់ពីពួកគេចាកចេញពីថ្នាក់របស់ខ្ញុំ។"}),
      photo: "/images/sokkhey.jpg",
    }
  ],

   ongoing_project: [
      {
        title: JSON.stringify({ en: "AI for Sustainable Agriculture", kh: "បញ្ញាសិប្បនិម្មិតសម្រាប់កសិកម្មប្រកបដោយចីរភាព" }),
        duration: JSON.stringify({ en: "2024 - 2026", kh: "ឆ្នាំ ២០២៤ - ២០២៦" }),
        partner: JSON.stringify({ en: "Ministry of Agriculture", kh: "ក្រសួងកសិកម្ម"}),
        funding: JSON.stringify({ en: "World Bank", kh: "ធនាគារពិភពលោក" }),
        students: JSON.stringify({ en: "10 MSc and PhD students", kh: "និស្សិតបណ្ឌិត និងអនុបណ្ឌិតចំនួន ១០" }),
        description: JSON.stringify({ en: "This project applies AI-driven solutions to improve crop yield prediction, optimize irrigation, and ensure food security for rural communities.", kh: "គម្រោងនេះប្រើប្រាស់បច្ចេកវិទ្យា AI ដើម្បីប៉ាន់ស្មានទិន្នផលដំណាំ ធ្វើអោយប្រសើរឡើងនូវប្រព័ន្ធស្រោចទឹក និងធានាអាហារសម្រាប់សហគមន៍ជនបទ។" }),
        investigators: JSON.stringify({ en: ["Dr. Sok Dara", "Prof. Chantha Kim"], kh: ["វេជ្ជបណ្ឌិត សុខ ដារ៉ា", "សាស្ត្រាចារ្យ ចន្ថា គិម"]})
      }
    ],
    
    navigation: [
      // ========= Main Menus ========>
      { name: JSON.stringify({ en: "Home", kh: "ទំព័រដើម" }), url: "/", parent: null, order: 1},
      { name: JSON.stringify({ en: "About Us", kh: "អំពីយើងខ្ញុំ" }), url: "/about", parent: null, order: 2},
      { name: JSON.stringify({ en: "Academics", kh: "ការសិក្សា" }), url: "/academics", parent: null, order: 3},
      { name: JSON.stringify({ en: "Faculty & Research", kh: "គណៈគ្រូ និង ការស្រាវជ្រាវ" }), url: "/faculty-research", parent: null, order: 4},
      { name: JSON.stringify({ en: "Students", kh: "និស្សិត" }), url: "/students", parent: null, order: 5},
      { name: JSON.stringify({ en: "News & Events", kh: "ព័ត៌មាន និង ព្រឹត្តិបត្រ" }), url: "/news", parent: null, order: 6},
      { name: JSON.stringify({ en: "Contact", kh: "ទំនាក់ទំនង" }), url: "/contact", parent: null, order: 7},
      { name: JSON.stringify({ en: "About AMS", kh: "អំពី AMS" }), url: "/about/ams", parent: "About Us", order: 1 },
      { name: JSON.stringify({ en: "Board of Trustees", kh: "គណៈគ្រប់គ្រង" }), url: "/about/board", parent: "About Us", order: 2 },
      { name: JSON.stringify({ en: "Accreditation", kh: "ការទទួលស្គាល់" }), url: "/about/accreditation", parent: "About Us", order: 3},
      { name: JSON.stringify({ en: "Industrial Partners", kh: "ដៃគូឧស្សាហកម្ម" }), url: "/about/partners", parent: "About Us", order: 4 },

      // ========  Academics Submenus ========>
      { name: JSON.stringify({ en: "Bachelor’s Degree", kh: "បណ្ឌិតភាព" }), url: "/academics/bachelor", parent: "Academics", order: 1},
      { name: JSON.stringify({ en: "Master’s Degree", kh: "ថ្នាក់បរិញ្ញាបត្រ" }), url: "/academics/master", parent: "Academics", order: 2 },
      { name: JSON.stringify({ en: "How to Apply", kh: "របៀបដាក់ពាក្យ" }), url: "/academics/how-to-apply", parent: "Academics", order: 3 },
      { name: JSON.stringify({ en: "Scholarships", kh: "ដំណើរការផ្តល់​ទឹកប្រាក់" }), url: "/academics/scholarships", parent: "Academics", order: 4},
      { name: JSON.stringify({ en: "Academic Calendar", kh: "ប្រតិទិនសិក្សា" }), url: "/academics/calendar", parent: "Academics", order: 5 },

      // ======== Faculty & Research Submenus ========>
      { name: JSON.stringify({ en: "Academic & Support Staff", kh: "គណៈគ្រូ និង បុគ្គលិកគាំទ្រ" }), url: "/faculty/staff", parent: "Faculty & Research", order: 1},
      { name: JSON.stringify({ en: "ReDA Lab", kh: "មន្ទីរ ReDA" }), url: "/faculty/reda-lab", parent: "Faculty & Research", order: 2},
      { name: JSON.stringify({ en: "Previous Collaborations", kh: "ការចូលរួមមុន" }), url: "/faculty/collaborations", parent: "Faculty & Research", order: 3 },
      { name: JSON.stringify({ en: "Ongoing Projects", kh: "គម្រោងកំពុងដំណើរការ" }), url: "/faculty/projects", parent: "Faculty & Research", order: 4 },

      // ======== Students Submenus ========>
      { name: JSON.stringify({ en: "Student’s Achievements", kh: "សមិទ្ធិផលនិស្សិត" }), url: "/students/achievements", parent: "Students", order: 1},
      { name: JSON.stringify({ en: "Student’s Life", kh: "ជីវិតនិស្សិត" }), url: "/students/life", parent: "Students", order: 2 },
      { name: JSON.stringify({ en: "Student’s Resources", kh: "ធនធាននិស្សិត" }), url: "/students/resources", parent: "Students", order: 3 },
      { name: JSON.stringify({ en: "Alumni", kh: "អតីតនិស្សិត" }), url: "/students/alumni", parent: "Students", order: 4 }
    ]
}