import { Controller, Get, Post, Patch, Delete, Param, Body, ParseIntPipe, UseGuards } from '@nestjs/common';
import { CreateRoleDto, UpdateRoleDto, UpdateRolePermissionsDto } from './dto';
import { PermissionsGuard } from '@/app/common/guard/permissions.guard';
import { RolesService } from './service';
import { Permissions } from '@/app/common/decorators/permission.decorator';

@Controller()
@UseGuards(PermissionsGuard)
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Get('setup')
  getSetup() {
    return this.rolesService.setup();
  }

  @Get()
  @Permissions('role.read')
  findAll() {
    return this.rolesService.findAll();
  }

  @Post()
  @Permissions('role.create')
  create(@Body() dto: CreateRoleDto) {
    return this.rolesService.create(dto.name);
  }

  @Get(':id')
  @Permissions('role.read')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.rolesService.findOne(id);
  }

  @Patch(':id')
  @Permissions('role.update')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateRoleDto) {
    return this.rolesService.update(id, dto);
  }

  @Delete(':id')
  @Permissions('role.delete')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.rolesService.remove(id);
  }

  @Patch(':id/permissions')
  @Permissions('role.updatePermissions')
  updatePermissions(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateRolePermissionsDto) {
    return this.rolesService.updatePermissions(id, dto.permission_ids);
  }
}