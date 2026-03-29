import { IsString, IsNotEmpty, IsOptional, IsObject } from 'class-validator';

export class CreateLayoutDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  slug: string;

  @IsOptional()
  @IsObject()
  settings?: Record<string, any>;
}

export class UpdateLayoutDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  slug?: string;

  @IsOptional()
  @IsObject()
  settings?: Record<string, any>;
}