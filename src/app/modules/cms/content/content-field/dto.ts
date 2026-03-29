import { PartialType } from '@nestjs/mapped-types';
import { IsString, IsBoolean, IsOptional, IsArray, IsInt, IsNumber } from 'class-validator';

export class ContentFieldDTO {
  @IsString()
  name: string;

  @IsInt()
  content_type_id: number;

  @IsInt()
  field_type_id: number;

  @IsBoolean()
  is_required: boolean;

  @IsOptional()
  @IsArray()
  options?: string[];

  @IsOptional()
  @IsInt()
  length?: number;

  @IsOptional()
  @IsInt()
  precision?: number;

  @IsOptional()
  @IsInt()
  scale?: number;

  @IsOptional()
  @IsString()
  relation_target?: string;

  @IsOptional()
  @IsString()
  default_value?: string;

  @IsOptional()
  @IsString()
  relation_type?: string;

  // API Flags
  @IsOptional()
  @IsBoolean()
  is_searchable?: boolean;

  @IsOptional()
  @IsBoolean()
  is_filterable?: boolean;

  @IsOptional()
  @IsBoolean()
  is_sortable?: boolean;

  @IsOptional()
  @IsBoolean()
  is_writable?: boolean;

  @IsOptional()
  @IsBoolean()
  is_exposed?: boolean;
}

export class UpdateContentFieldDTO extends PartialType(ContentFieldDTO) {}