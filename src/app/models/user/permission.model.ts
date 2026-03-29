import { Table, Column, Model, DataType, BelongsToMany } from 'sequelize-typescript';
import Role from './role.model';
import RolePermission from './role-permission.model';

@Table({ 
  tableName: 'permissions', 
  timestamps: true,
  comment: 'Permissions table defining actions allowed for roles'
})
class Permission extends Model<Permission> {
  @Column({ 
    type: DataType.INTEGER, 
    autoIncrement: true, 
    primaryKey: true,
    comment: 'Primary key of the permissions table'
  })
  id: number;

  @Column({ 
    type: DataType.STRING(50), 
    unique: true, 
    allowNull: false,
    comment: 'Unique permission name used for RBAC'
  })
  name: string;

  @Column({ 
    type: DataType.TEXT, 
    allowNull: true,
    comment: 'Optional description of the permission'
  })
  description: string;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: true,
    comment: 'Status of the permission (active/inactive)'
  })
  status: boolean;

  @BelongsToMany(() => Role, () => RolePermission)
  roles: Role[];
}

export default Permission;