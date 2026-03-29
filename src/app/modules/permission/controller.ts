import { PermissionsGuard } from '@/app/common/guard/permissions.guard';
import { Controller, Get, Post, Patch, Delete, Param, Body, ParseIntPipe, UseGuards } from '@nestjs/common';
import { PermissionsService } from './service';
import { Permissions } from '@/app/common/decorators/permission.decorator';
import { CreatePermissionDto, UpdatePermissionDto } from './dto';

@Controller()
@UseGuards(PermissionsGuard)
export class PermissionsController {
  constructor(private readonly permissionsService: PermissionsService) {}

  @Get()
  @Permissions('permission.read')
  findAll() {
    return this.permissionsService.findAll();
  }

  @Post()
  @Permissions('permission.create')
  create(@Body() dto: CreatePermissionDto) {
    return this.permissionsService.create(dto.name, dto.description);
  }

  @Get(':id')
  @Permissions('permission.read')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.permissionsService.findOne(id);
  }

  @Patch(':id')
  @Permissions('permission.update')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePermissionDto) {
    return this.permissionsService.update(id, dto);
  }

  @Delete(':id')
  @Permissions('permission.delete')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.permissionsService.remove(id);
  }
}