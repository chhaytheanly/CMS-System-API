import { Module } from '@nestjs/common';
import { ContentFieldService } from './service';
import { ContentFieldController } from './controller';

@Module({
  providers: [ContentFieldService],
  controllers: [ContentFieldController],
})
export class ContentFieldModule {}