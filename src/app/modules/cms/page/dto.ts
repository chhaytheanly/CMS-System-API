import { IsString, IsNotEmpty, IsNumber, IsOptional, ArrayNotEmpty, IsArray } from 'class-validator';

export class CreatePageDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  slug: string;

  @IsOptional()
  @IsNumber()
  layout_id?: number;

  @IsOptional()
  @IsString()
  status?: 'draft' | 'published' | 'archived';
}

export class UpdatePageDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  slug?: string;

  @IsOptional()
  @IsNumber()
  layout_id?: number;

  @IsOptional()
  @IsString()
  status?: 'draft' | 'published' | 'archived';
}

export class ReorderSectionsDto {
  @IsArray()
  @ArrayNotEmpty()
  @IsNumber({}, { each: true })
  section_order_array: number[];
}

export class ReorderItemsDto {
  @IsArray()
  @ArrayNotEmpty()
  @IsNumber({}, { each: true })
  item_order_array: number[];
}