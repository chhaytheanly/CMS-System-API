import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import * as bcrypt from 'bcryptjs';
import Role from './role.model';

const SALT_ROUNDS = 10;

@Table({ tableName: 'users', timestamps: true, comment: 'Stores user accounts with roles' })
class User extends Model<User> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
    comment: 'Primary key of the users table'
  })
  id: number;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
    comment: 'Full name of the user'
  })
  name: string;

  @Column({
    type: DataType.STRING(255),
    unique: true,
    allowNull: false,
    comment: 'Unique email of the user'
  })
  email: string;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: true,
    comment: 'Status of the user to show user active or not'
  })
  status: boolean;

  @Column({
    type: DataType.STRING(200),
    allowNull: false,
    defaultValue: "/images/default-avatar.png",
    comment: 'Avatar of the user to show user profile'
  })
  avatar: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
    comment: 'Hashed password',
    set(value: string) {
      if (value) {
        const salt = bcrypt.genSaltSync(SALT_ROUNDS);
        const hash = bcrypt.hashSync(value, salt);
        this.setDataValue('password', hash);
      }
    },
  })
  password: string;



  @ForeignKey(() => Role)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    comment: 'Foreign key referencing the roles table'
  })
  role_id: number;

  @BelongsTo(() => Role)
  role: Role;

  // Compare password
  async validatePassword(password: string): Promise<boolean> {
    return bcrypt.compare(password, this.password);
  }
}

export default User;