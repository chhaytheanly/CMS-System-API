import { Table, Column, Model, ForeignKey, BelongsTo, DataType } from 'sequelize-typescript';
import Role from './role.model';
import Permission from './permission.model';

@Table({ 
  tableName: 'role_permissions', 
  timestamps: false,
  comment: 'Pivot table linking roles to permissions for RBAC'
})
class RolePermission extends Model<RolePermission> {
  @Column({ 
    type: DataType.INTEGER, 
    autoIncrement: true, 
    primaryKey: true,
    comment: 'Primary key of the role_permissions table'
  })
  id: number;

  @ForeignKey(() => Role)
  @Column({ 
    type: DataType.INTEGER,
    allowNull: false,
    comment: 'Foreign key referencing roles.id'
  })
  role_id: number;

  @ForeignKey(() => Permission)
  @Column({ 
    type: DataType.INTEGER,
    allowNull: false,
    comment: 'Foreign key referencing permissions.id'
  })
  permission_id: number;

  @BelongsTo(() => Role)
  role: Role;

  @BelongsTo(() => Permission)
  permission: Permission;
}

export default RolePermission;