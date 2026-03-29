import { PartialType } from '@nestjs/mapped-types';
import { IsString, IsNotEmpty, IsNumber, IsOptional, IsObject } from 'class-validator';

export class CreateTemplateDto {
  @IsNumber()
  content_type_id: number;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  slug: string;

  @IsObject()
  @IsOptional()
  default_settings?: Record<string, any>;
}

export class UpdateTemplateDto extends PartialType(CreateTemplateDto) {}