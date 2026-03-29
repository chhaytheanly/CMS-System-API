import { Module } from '@nestjs/common';
import { PageItemService } from './service';
import { PageItemController } from './controller';

@Module({
  providers: [PageItemService],
  controllers: [PageItemController],
  exports: [PageItemService],
})
export class PageItemsModule {}