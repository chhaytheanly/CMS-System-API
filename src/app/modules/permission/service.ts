import { Injectable, NotFoundException } from '@nestjs/common';
import Permission from '@/app/models/user/permission.model';

@Injectable()
export class PermissionsService {
    async findAll(): Promise<Permission[]> {
        return Permission.findAll();
    }

    async create(name: string, description?: string, status: boolean = true): Promise<Permission> {
        return Permission.create({ name, description, status });
    }

    async findOne(id: number): Promise<Permission> {
        const permission = await Permission.findByPk(id);
        if (!permission) throw new NotFoundException('Permission not found');
        return permission;
    }

    async update(id: number, data: Partial<Pick<Permission, 'name' | 'description' | 'status'>>): Promise<Permission> {
        const permission = await this.findOne(id);
        Object.assign(permission, data);
        await permission.save();
        return permission;
    }

    async remove(id: number): Promise<{ message: string }> {
        const permission = await this.findOne(id);
        await permission.destroy();
        return { message: 'Permission is removed successfully.' }
    }
}