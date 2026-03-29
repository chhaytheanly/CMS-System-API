import { Module } from '@nestjs/common';
import { FieldTypeService } from './service';
import { FieldTypeController } from './controller';

@Module({
  providers: [FieldTypeService],
  controllers: [FieldTypeController],
})
export class FieldTypeModule {}