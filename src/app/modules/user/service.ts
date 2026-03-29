import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import User from '@/app/models/user/user.model';
import Role from '@/app/models/user/role.model';
import UserToken from '@/app/models/user/user-token.model';
import { CreateUserDto, UpdateUserDto, ChangePasswordDto } from './dto';
import Permission from '@/app/models/user/permission.model';

@Injectable()
export class UsersService {
  async findAll() {
    const users = await User.findAll({
      attributes: ['id', 'name', 'email', 'status', 'avatar'], // pick only necessary fields
      include: [
        {
          model: Role,
          as: 'role',
          attributes: ['name'],
        },
      ],
      order: [["id", "ASC"]]
    });

    // Map to clean UserType
    return users.map(user => ({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role?.name || 'N/A',
      status: user.status,
      avatar: user.avatar,
    }));
  }

  async findOne(id: number): Promise<User> {
    const user = await User.findOne({
      where: { id },
      attributes: ['id', 'name', 'email', 'status', 'avatar', 'createdAt', 'updatedAt'], // exclude password
      include: [
        {
          model: Role,
          attributes: ['id', 'name'],
          include: [
            {
              model: Permission,
              attributes: ['id', 'name', 'description'],
              through: { attributes: [] }
            },
          ],
        },
      ],
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async create(dto: CreateUserDto): Promise<User> {
    return User.create(dto);
  }

  async update(id: number, dto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);
    await user.update(dto);
    return user;
  }

  async remove(id: number): Promise<{ message: string }> {
    const user = await this.findOne(id);
    await user.destroy();
    return { message: 'User is deleted successfully.' }
  }

  async changePassword(id: number, dto: ChangePasswordDto): Promise<{ message: string }> {
    const user = await this.findOne(id);
    const valid = await user.validatePassword(dto.oldPassword);
    if (!valid) throw new UnauthorizedException('Old password is incorrect');
    await user.update({ password: dto.newPassword });
    return { message: 'Password is changed successfully.' }
  }

  async updateRole(id: number, role_id: number): Promise<User> {
    const user = await this.findOne(id);
    const role = await Role.findByPk(role_id);
    if (!role) throw new NotFoundException('Role not found');
    await user.update({ role_id });
    return user;
  }

  async listSessions(userId: number) {
    return UserToken.findAll({ where: { user_id: userId, revoked: false } });
  }
}