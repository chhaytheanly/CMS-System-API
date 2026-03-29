// =================================================================>> Core Libraries
import { Routes } from "@nestjs/core";
import { AuthModule } from "./modules/auth/module";
import { UsersModule } from "./modules/user/module";
import { RolesModule } from "./modules/role/module";
import { PermissionsModule } from "./modules/permission/module";
import { SessionsModule } from "./modules/session/module";
import { CMSModule } from "./modules/cms/module";
import { cmsRoutes } from "./modules/cms/routes";
import { DashboardModule } from "./modules/dashboard/module";

// =================================================================>> Custom Libraries

export const appRoutes: Routes = [{
    path: 'api',
    children: [
        {
            path: 'v1',
            children: [
                {
                    path: 'auth',
                    module: AuthModule
                },
                {
                    path: 'users',
                    module: UsersModule
                },
                {
                    path: 'roles',
                    module: RolesModule
                },
                {
                    path: 'permissions',
                    module: PermissionsModule
                },
                {
                    path: 'sessions',
                    module: SessionsModule
                },
                {
                    path: 'cms',
                    children: cmsRoutes
                },
                {
                    path: 'dashoard',
                    module: DashboardModule
                }
            ],
        }
    ]
}]
