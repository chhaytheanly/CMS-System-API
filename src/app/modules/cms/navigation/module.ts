import { Module } from '@nestjs/common';
import { NavigationService } from './service';
import { NavigationController } from './controller';

@Module({
  providers: [NavigationService],
  controllers: [NavigationController],
  exports: [NavigationService],
})
export class NavigationsModule {}