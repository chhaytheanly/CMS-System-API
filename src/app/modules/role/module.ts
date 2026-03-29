import { Module } from '@nestjs/common';
import { RolesService } from './service';
import { RolesController } from './controller';

@Module({
  providers: [RolesService],
  controllers: [RolesController],
  exports: [RolesService],
})
export class RolesModule {}