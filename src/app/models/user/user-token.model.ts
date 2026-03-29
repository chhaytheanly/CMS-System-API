import {
  Table, Column, Model, DataType, ForeignKey, BelongsTo, Index, AllowNull,
} from 'sequelize-typescript';
import * as bcrypt from 'bcryptjs';
import User from './user.model';

const SALT_ROUNDS = 10;

@Table({ tableName: 'user_tokens', timestamps: true, comment: 'Stores refresh tokens per user session' })
export default class UserToken extends Model<UserToken> {
  @Column({ 
    type: DataType.INTEGER, 
    autoIncrement: true, 
    primaryKey: true, 
    comment: 'Primary key of the user_tokens table' 
  })
  id: number;

  @ForeignKey(() => User)
  @Index
  @Column({ 
    type: DataType.INTEGER, 
    allowNull: false, 
    comment: 'Foreign key to the users table' 
  })
  user_id: number;

  @BelongsTo(() => User)
  user: User;

  @Index
  @Column({ 
    type: DataType.STRING(64), 
    allowNull: false, 
    comment: 'JWT ID (jti) to uniquely identify the token/session' 
  })
  jti: string;

  @AllowNull(false)
  @Column({
    type: DataType.STRING(255),
    comment: 'Hashed refresh token',
    set(value: string) {
      if (value) {
        const salt = bcrypt.genSaltSync(SALT_ROUNDS);
        const hash = bcrypt.hashSync(value, salt);
        this.setDataValue('token_hash', hash);
      }
    },
  })
  token_hash: string;

  @Column({ type: DataType.STRING(255), comment: 'Device name or description', allowNull: true })
  device?: string;

  @Column({ type: DataType.STRING(45), allowNull: false, comment: 'IP address of the client' })
  ip: string;

  @Column({ type: DataType.STRING(255), allowNull: false, comment: 'Browser information' })
  browser: string;

  @Column({ type: DataType.STRING(255), allowNull: false, comment: 'Operating system information' })
  os: string;

  @Column({ type: DataType.STRING(255), allowNull: false, comment: 'Client platform (Web, Mobile, etc.)' })
  platform: string;

  @Index
  @Column({ type: DataType.DATE, comment: 'Token expiration datetime' })
  expires_at: Date;

  @Column({ type: DataType.BOOLEAN, defaultValue: false, comment: 'Indicates if the token has been revoked' })
  revoked: boolean;

  async compare(rawToken: string): Promise<boolean> {
    return bcrypt.compare(rawToken, this.token_hash);
  }
}