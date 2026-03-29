import { Module } from '@nestjs/common';
import { PermissionsService } from './service';
import { PermissionsController } from './controller';

@Module({
  providers: [PermissionsService],
  controllers: [PermissionsController],
  exports: [PermissionsService],
})
export class PermissionsModule {}