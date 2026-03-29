import { PartialType } from '@nestjs/mapped-types';
import { IsString, IsOptional } from 'class-validator';

export class ContentTypeDTO {
  @IsString()
  name: string;

  @IsString()
  table_name: string;

  @IsString()
  slug: string;

  @IsOptional()
  create_by?: number;

  @IsOptional()
  @IsString()
  description?: string;
}

ContentTypeDTO

export class UpdateContentTypeDTO extends PartialType(ContentTypeDTO) {}