import { Table, Column, Model, DataType, ForeignKey } from 'sequelize-typescript';
import User from './user.model';

@Table({ tableName: 'audit_logs', timestamps: true })
class AuditLog extends Model<AuditLog> {
  @Column({ type: DataType.INTEGER, autoIncrement: true, primaryKey: true })
  id: number;

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER, allowNull: true })
  user_id?: number;

  @Column({ type: DataType.STRING(50), allowNull: false })
  action: string;

  @Column({ type: DataType.STRING(100), allowNull: true })
  resource: string;

  @Column({ type: DataType.JSONB, allowNull: true })
  old_value?: any;

  @Column({ type: DataType.JSONB, allowNull: true })
  new_value?: any;

  @Column({ type: DataType.JSONB, allowNull: true })
  device_info?: any;

  @Column({ type: DataType.STRING(100), allowNull: true })
  jti?: string;
}

export default AuditLog;