import { Table, Column, Model, DataType, HasMany, BelongsToMany } from 'sequelize-typescript';
import User from './user.model';
import RolePermission from './role-permission.model';
import Permission from './permission.model';

@Table({ tableName: 'roles', timestamps: true, comment: 'Stores user roles with associated permissions' })
class Role extends Model<Role> {
  @Column({ 
    type: DataType.INTEGER, 
    autoIncrement: true, 
    primaryKey: true,
    comment: 'Primary key of the roles table'
  })
  id: number;

  @Column({ 
    type: DataType.STRING(50), 
    allowNull: false,
    comment: 'Name of the role (e.g., Admin, Lecturer, Student)'
  })
  name: string;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: true,
    comment: 'Status of the role (active/inactive)'
  })
  status: boolean;

  @HasMany(() => User)
  users: User[];

  @BelongsToMany(() => Permission, () => RolePermission)
  permissions: Permission[];
}

export default Role;