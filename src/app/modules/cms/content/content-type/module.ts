import { Module } from '@nestjs/common';
import { ContentTypeService } from './service';
import { ContentTypeController } from './controller';

@Module({
  providers: [ContentTypeService],
  controllers: [ContentTypeController],
})
export class ContentTypeModule {}