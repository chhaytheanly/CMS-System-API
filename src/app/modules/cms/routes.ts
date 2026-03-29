// =================================================================>> Core Libraries
import { Routes } from "@nestjs/core";
import { TemplatesModule } from "./template/module";
import { PagesModule } from "./page/module";
import { LayoutsModule } from "./layout/module";
import { PageSectionsModule } from "./page-section/module";
import { PageItemsModule } from "./page-item/module";
import { NavigationsModule } from "./navigation/module";
import { NavigationItemsModule } from "./navigation-item/module";
import { ScheduleTasksModule } from "./scheduled-task/module";
import { contentRoutes } from "./content/routes";

// =================================================================>> Custom Libraries

export const cmsRoutes: Routes = [{
    path: '/',
    children: [
        {
            path: 'templates',
            module: TemplatesModule
        },
        {
            path: 'contents',
            children: contentRoutes
        },
        {
            path: 'pages',
            module: PagesModule
        },
        {
            path: 'layouts',
            module: LayoutsModule
        },
        {
            path: 'page-sections',
            module: PageSectionsModule
        },
        {
            path: 'page-items',
            module: PageItemsModule
        },
        {
            path: 'navigations',
            module: NavigationsModule
        },
        {
            path: 'navigation-items',
            module: NavigationItemsModule
        },
        {
            path: 'schedule-tasks',
            module: ScheduleTasksModule
        },
    ]
}]
