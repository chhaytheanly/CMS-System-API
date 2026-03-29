import { Type } from 'class-transformer';
import { IsString, IsNotEmpty, IsOptional, IsArray, IsInt } from 'class-validator';


export class CreateRoleDto {
  @IsString()
  @IsNotEmpty()
  name: string;
}

export class UpdateRoleDto {
  @IsString()
  @IsOptional()
  name?: string;
  status?: boolean;
}

export class UpdateRolePermissionsDto {
  @IsArray()
  @IsInt({ each: true })
  permission_ids: number[];
}