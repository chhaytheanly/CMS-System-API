import { Controller, Get, Delete, Param, UseGuards } from '@nestjs/common';
import { SessionsService } from './service';
import { PermissionsGuard } from '@/app/common/guard/permissions.guard';
import { Permissions } from '@/app/common/decorators/permission.decorator';

@Controller()
@UseGuards(PermissionsGuard)
export class SessionsController {
  constructor(private readonly sessionsService: SessionsService) {}

  // GET /sessions -> list all active sessions
  @Get()
  @Permissions('session.read')
  findAll() {
    return this.sessionsService.findAll();
  }

  // DELETE /sessions/:jti -> revoke a session
  @Delete(':jti')
  @Permissions('session.revoke')
  revoke(@Param('jti') jti: string) {
    return this.sessionsService.revoke(jti);
  }
}