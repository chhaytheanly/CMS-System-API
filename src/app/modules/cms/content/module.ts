import { Module } from '@nestjs/common';
import { ContentFieldModule } from './content-field/module';
import { ContentTypeModule } from './content-type/module';
import { FieldTypeModule } from './field-type/module';
import { TableDataModule } from './table-data/module';
import { EventStatusModule } from './event-status/module';
import { UniversityModule } from './university/module';

@Module({
  imports: [
    ContentFieldModule,
    ContentTypeModule,
    FieldTypeModule,
    TableDataModule,
    EventStatusModule,
    UniversityModule,
  ]
})
export class ContentsModule {}