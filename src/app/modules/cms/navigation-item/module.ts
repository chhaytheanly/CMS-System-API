import { Module } from '@nestjs/common';
import { NavigationItemService } from './service';
import { NavigationItemController } from './controller';

@Module({
  providers: [NavigationItemService],
  controllers: [NavigationItemController],
  exports: [NavigationItemService],
})
export class NavigationItemsModule {}