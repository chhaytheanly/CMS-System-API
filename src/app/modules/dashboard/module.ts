import { Module } from '@nestjs/common';
import { DashboardService } from './service';
import { DashboardController } from './controller';

@Module({
  providers: [DashboardService],
  controllers: [DashboardController],
  exports: [DashboardService],
})
export class DashboardModule {}