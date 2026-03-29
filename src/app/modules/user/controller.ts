import { Controller, Get, Post, Patch, Delete, Param, Body, ParseIntPipe, UseGuards, UseInterceptors, UploadedFile, ForbiddenException } from '@nestjs/common';
import { CreateUserDto, UpdateUserDto, ChangePasswordDto } from './dto';
import { UsersService } from './service';
import { Permissions } from '@/app/common/decorators/permission.decorator';
import { PermissionsGuard } from '@/app/common/guard/permissions.guard';
import { UploadImage } from '@/app/common/decorators/upload-image.decorator';
import { UserDecorator } from '@/app/common/decorators/user.decorator';
import User from '@/app/models/user/user.model';

@Controller()
@UseGuards(PermissionsGuard)
export class UsersController {
  constructor(private readonly _service: UsersService) { }

  @Get()
  @Permissions('user.read')
  findAll() {
    return this._service.findAll();
  }

  @Post()
  @Permissions('user.create')
  @UploadImage({ fieldName: 'avatar', maxSizeMB: 5 })
  create(@Body() dto: CreateUserDto, @UploadedFile() file?: Express.Multer.File) {
    const avatarPath = file ? `/images/${file.filename}` : undefined;
    return this._service.create({ ...dto, avatar: avatarPath });
  }

  @Get(':id')
  @Permissions('user.read')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this._service.findOne(id);
  }

  @Patch(':id')
  @Permissions('user.update')
  @UploadImage({ fieldName: 'avatar', maxSizeMB: 5 })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateUserDto, @UploadedFile() file?: Express.Multer.File) {
    const avatarPath = file ? `/images/${file.filename}` : undefined;
    return this._service.update(id, { ...dto, avatar: avatarPath });
  }

  @Delete(':id')
  @Permissions('user.delete')
  remove(@Param('id', ParseIntPipe) id: number, @UserDecorator('id') user_id: number) {
    if (id === user_id) {
      throw new ForbiddenException("You cannot delete your own account or currently logged-in user");
    }
    return this._service.remove(id);
  }

  @Patch(':id/password')
  @Permissions('user.changePassword')
  changePassword(@Param('id', ParseIntPipe) id: number, @Body() dto: ChangePasswordDto) {
    return this._service.changePassword(id, dto);
  }

  @Patch(':id/role')
  @Permissions('user.updateRole')
  updateRole(@Param('id', ParseIntPipe) id: number, @Body('role_id') role_id: number) {
    return this._service.updateRole(id, role_id);
  }

  @Get(':id/sessions')
  @Permissions('user.readSessions')
  listSessions(@Param('id', ParseIntPipe) id: number) {
    return this._service.listSessions(id);
  }
}