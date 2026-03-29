import { IsString, IsNotEmpty, IsOptional, IsInt, IsObject, IsArray } from 'class-validator';

export class CreateNavigationItemDto {
  @IsInt()
  @IsNotEmpty()
  navigation_id: number;

  @IsOptional()
  @IsInt()
  parent_id?: number;

  @IsString()
  @IsNotEmpty()
  label: string;

  @IsString()
  @IsNotEmpty()
  url: string;

  @IsOptional()
  @IsInt()
  order_index?: number;

  @IsOptional()
  @IsObject()
  settings?: Record<string, any>;
}


export class UpdateNavigationItemDto {
  @IsOptional()
  @IsString()
  label?: string;

  @IsOptional()
  @IsString()
  url?: string;

  @IsOptional()
  @IsInt()
  order_index?: number;

  @IsOptional()
  @IsObject()
  settings?: Record<string, any>;
}

export class ReorderNavigationItemsDto {
  @IsArray()
  @IsInt({ each: true })
  order_array: number[];
}