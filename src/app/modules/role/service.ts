import { Injectable, NotFoundException } from '@nestjs/common';
import Role from '@/app/models/user/role.model';
import Permission from '@/app/models/user/permission.model';
import { UpdateRoleDto } from './dto';

@Injectable()
export class RolesService {

  async setup(): Promise<Role[]> {
    const roles = await Role.findAll({
      attributes: ['id', 'name']
    })
    return roles;
  }

  async findAll(): Promise<Role[]> {
    return Role.findAll({ include: [Permission] });
  }

  async create(name: string): Promise<Role> {
    return Role.create({ name });
  }

  async findOne(id: number): Promise<Role> {
    const role = await Role.findByPk(id, { include: [Permission] });
    if (!role) throw new NotFoundException('Role not found');
    return role;
  }

  async update(id: number, dto: UpdateRoleDto): Promise<Role> {
    const role = await Role.findByPk(id);
    if (!role) throw new NotFoundException('Role not found');
    if (dto.name !== undefined) role.name = dto.name;
    if (dto.status !== undefined) role.status = dto.status;
    await role.save();
    return role;
  }

  async remove(id: number): Promise<{message: string}> {
    const role = await this.findOne(id);
    await role.destroy();
    return {message: 'Role is removed successfully.'}
  }

  async updatePermissions(id: number, permission_ids: number[]): Promise<Role> {
    const role = await this.findOne(id);
    const permissions = await Permission.findAll({ where: { id: permission_ids } });
    await role.$set('permissions', permissions);
    return this.findOne(id); // return updated role with permissions
  }
}