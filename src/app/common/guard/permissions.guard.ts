import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import User from '@/app/models/user/user.model';
import RolePermission from '@/app/models/user/role-permission.model';
import Permission from '@/app/models/user/permission.model';

@Injectable()
export class PermissionsGuard implements CanActivate {
    constructor(private reflector: Reflector) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const requiredPermissions: string[] = this.reflector.get<string[]>('permissions', context.getHandler());
        if (!requiredPermissions || requiredPermissions.length === 0) return true;

        const request = context.switchToHttp().getRequest();
        const user: User = request.user;

        if (!user) return false;

        // Fetch role permissions from DB
        const rolePermissions = await RolePermission.findAll({
            where: {
                role_id: user.role_id
            },
            include: [
                {
                    model: Permission
                }
            ],
        });

        const userPermissions = rolePermissions.map((rp) => rp.permission.name);

        const hasPermission = requiredPermissions.every((p) => userPermissions.includes(p));
        if (!hasPermission) throw new ForbiddenException('Insufficient permissions');

        return true;
    }
}