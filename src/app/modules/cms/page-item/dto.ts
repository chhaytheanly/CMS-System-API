import { IsInt, IsNotEmpty, IsOptional, IsObject } from 'class-validator';

export class CreatePageItemDto {
  @IsInt()
  @IsNotEmpty()
  section_id: number;

  @IsInt()
  @IsNotEmpty()
  content_id: number;

  @IsInt()
  @IsNotEmpty()
  template_id: number;

  @IsOptional()
  @IsObject()
  settings?: Record<string, any>;

  @IsOptional()
  @IsInt()
  position?: number;

  @IsOptional()
  @IsObject()
  coords?: Record<string, any>;
}

export class UpdatePageItemDto {
  @IsOptional()
  @IsObject()
  settings?: Record<string, any>;

  @IsOptional()
  @IsInt()
  position?: number;

  @IsOptional()
  @IsObject()
  coords?: Record<string, any>;
}

export class UpdatePositionDto {
  @IsInt()
  @IsNotEmpty()
  position: number;

  @IsObject()
  @IsNotEmpty()
  coords: Record<string, any>;
}


export class ApplyOverridesDto {
  @IsObject()
  @IsNotEmpty()
  overrides: Record<string, any>;
}