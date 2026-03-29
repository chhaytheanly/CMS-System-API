import { Module } from '@nestjs/common';
import { PageService } from './service';
import { PageController } from './controller';

@Module({
  providers: [PageService],
  controllers: [PageController],
  exports: [PageService],
})
export class PagesModule {}