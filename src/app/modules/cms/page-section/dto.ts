import { IsString, IsNotEmpty, IsOptional, IsObject } from 'class-validator';

export class CreateSectionDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsOptional()
  @IsObject()
  grid_settings?: Record<string, any>;
}

export class UpdateSectionDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsObject()
  grid_settings?: Record<string, any>;
}

export class UpdateGridSettingsDto {
  @IsObject()
  @IsNotEmpty()
  grid_settings: Record<string, any>;
}