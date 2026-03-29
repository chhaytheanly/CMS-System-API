// =================================================================>> Core Libraries
import { Module, NestModule } from '@nestjs/common';
import { TemplatesModule } from './template/module';
import { PagesModule } from './page/module';
import { LayoutsModule } from './layout/module';
import { PageSectionsModule } from './page-section/module';
import { PageItemsModule } from './page-item/module';
import { NavigationsModule } from './navigation/module';
import { NavigationItemsModule } from './navigation-item/module';
import { ScheduleTasksModule } from './scheduled-task/module';
import { ContentsModule } from './content/module';

// =================================================================>> Third Party Libraries

// =================================================================>> Custom Libraries


@Module({
  imports: [
    ContentsModule,
    TemplatesModule,
    PagesModule,
    LayoutsModule,
    PageSectionsModule,
    PageItemsModule,
    NavigationsModule,
    NavigationItemsModule,
    ScheduleTasksModule,
  ],
})
export class CMSModule {}