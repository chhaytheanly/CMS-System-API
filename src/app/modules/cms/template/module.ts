import { Module } from '@nestjs/common';
import { TemplatesService } from './service';
import { TemplatesController } from './controller';

@Module({
  providers: [TemplatesService],
  controllers: [TemplatesController],
  exports: [TemplatesService],
})
export class TemplatesModule {}