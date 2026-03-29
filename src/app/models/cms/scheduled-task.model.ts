import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table({
  tableName: 'cms_scheduled_tasks',
  timestamps: true,
  comment: 'Stores scheduled publish/unpublish tasks for CMS entities',
})
class ScheduledTask extends Model<ScheduledTask> {
  @Column({
    type: DataType.BIGINT,
    autoIncrement: true,
    primaryKey: true,
  })
  id: number;

  @Column({
    type: DataType.STRING(50),
    allowNull: false,
    comment: 'Entity type: content | page | etc.',
  })
  entity_type: string;

  @Column({
    type: DataType.BIGINT,
    allowNull: false,
    comment: 'Target entity ID',
  })
  entity_id: number;

  @Column({
    type: DataType.ENUM('publish', 'unpublish'),
    allowNull: false,
    comment: 'Task type: publish or unpublish',
  })
  action: 'publish' | 'unpublish';

  @Column({
    type: DataType.DATE,
    allowNull: false,
    comment: 'Scheduled date and time for the task',
  })
  execute_at: Date;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
    comment: 'Whether the task has been executed',
  })
  executed: boolean;
}

export default ScheduledTask