import { Module } from '@nestjs/common';
import { PageSectionService } from './service';
import { PageSectionController } from './controller';

@Module({
  providers: [PageSectionService],
  controllers: [PageSectionController],
  exports: [PageSectionService],
})
export class PageSectionsModule {}