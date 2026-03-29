import User from "@/app/models/user/user.model";
import Role from "@/app/models/user/role.model";
import Permission from "@/app/models/user/permission.model";
import RolePermission from "@/app/models/user/role-permission.model";

export class UserSeeder {
  public static async seed() {
    try {
      await this.seedRole();
      await this.seedPermission();
      await this.seedRolePermission();
      await this.seedUser();

      console.log('\x1b[32m%s\x1b[0m', 'Seeding completed successfully.');
    } catch (error) {
      console.error('Seeding failed:', error);
    }
  }

  private static async seedRole() {
    await Role.bulkCreate(data.roles, { ignoreDuplicates: true });
  }

  private static async seedPermission() {
    await Permission.bulkCreate(data.permissions, { ignoreDuplicates: true });
  }

  private static async seedRolePermission() {
    await RolePermission.bulkCreate(data.role_permissions, { ignoreDuplicates: true });
  }

  private static async seedUser() {
    await User.bulkCreate(data.users, { ignoreDuplicates: true });
  }
}

const data = {
  roles: [
    { name: 'Admin' },
    { name: 'Lecturer' },
    { name: 'Student' },
  ],
  permissions: [
    // Course / CMS / Grades
    { name: 'can_edit_courses', description: 'Create/edit courses' },
    { name: 'can_publish_pages', description: 'Publish CMS pages' },
    { name: 'can_grade_students', description: 'Enter/edit grades' },
    // User management
    { name: 'user.read', description: 'Can list users' },
    { name: 'user.create', description: 'Can create users' },
    { name: 'user.update', description: 'Can update users' },
    { name: 'user.delete', description: 'Can delete users' },
    { name: 'user.changePassword', description: 'Can change password' },
    { name: 'user.updateRole', description: 'Can update user roles' },
    { name: 'user.readSessions', description: 'Can view sessions/devices' },
    { name: 'role.read', description: 'Can list roles' },
    { name: 'role.create', description: 'Can create roles' },
    { name: 'role.update', description: 'Can update roles' },
    { name: 'role.delete', description: 'Can delete roles' },
    { name: 'role.updatePermissions', description: 'Can assign/remove permissions' },
    { name: 'permission.read', description: 'Can list permissions' },
    { name: 'permission.create', description: 'Can create permissions' },
    { name: 'permission.update', description: 'Can update permissions' },
    { name: 'permission.delete', description: 'Can delete permissions' },
    { name: 'session.read', description: 'Can list all active sessions' },
    { name: 'session.revoke', description: 'Can revoke a session' },
  ],

  role_permissions: [
    { role_id: 1, permission_id: 1 },
    { role_id: 1, permission_id: 2 },
    { role_id: 1, permission_id: 3 },
    { role_id: 1, permission_id: 4 },
    { role_id: 1, permission_id: 5 },
    { role_id: 1, permission_id: 6 },
    { role_id: 1, permission_id: 7 },
    { role_id: 1, permission_id: 8 },
    { role_id: 1, permission_id: 9 },
    { role_id: 1, permission_id: 10 },
    { role_id: 1, permission_id: 11 },
    { role_id: 1, permission_id: 12 },
    { role_id: 1, permission_id: 13 },
    { role_id: 1, permission_id: 14 },
    { role_id: 1, permission_id: 15 },
    { role_id: 1, permission_id: 16 },
    { role_id: 1, permission_id: 17 },
    { role_id: 1, permission_id: 18 },
    { role_id: 1, permission_id: 19 },
    { role_id: 1, permission_id: 20 },
    { role_id: 1, permission_id: 21 },
    { role_id: 2, permission_id: 1 },
    { role_id: 2, permission_id: 2 },
  ],
  users: [
    { name: 'Admin', email: 'chhaytheanly@ams.com', password: '12345678', role_id: 1, avatar: "/images/ChhayTheanLY.jpg" },
    { name: 'Lecturer', email: 'student@ams.com', password: '12345678', role_id: 2 },
    { name: 'Student', email: 'student2@ams.com', password: '12345678', role_id: 3 },
  ]
};