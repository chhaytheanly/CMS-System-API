import { IsString, IsNotEmpty, IsOptional, IsNumber } from 'class-validator';

export class CreateNavigationDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  slug: string;

  @IsOptional()
  layout_id?: number;
}

export class UpdateNavigationDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  slug?: string;

  @IsOptional()
  @IsNumber()
  layout_id?: number;
}