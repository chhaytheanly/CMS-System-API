import { Module } from '@nestjs/common';
import { LayoutService } from './service';
import { LayoutController } from './controller';

@Module({
  providers: [LayoutService],
  controllers: [LayoutController],
  exports: [LayoutService],
})
export class LayoutsModule {}