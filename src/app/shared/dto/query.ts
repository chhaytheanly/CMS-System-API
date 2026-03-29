import {
  IsOptional,
  IsString,
  IsNumber,
  IsInt,
  Min,
  Max,
  IsObject
} from 'class-validator';
import { Type, Transform } from 'class-transformer';

export class QueryOptionsDto {
  @IsOptional()
  @Transform(({ value }) => value?.split(',').map((f: string) => f.trim()))
  @IsString({ each: true })
  fields?: string[]; // array of field names instead of raw string

  @IsOptional()
  @Transform(({ value }) => value?.split(',').map((r: string) => r.trim()))
  @IsString({ each: true })
  include?: string[]; // relations as array: ["author","comments"]

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1; // default page = 1

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 10; // default limit = 20

  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsObject()
  @Transform(({ value }) => {
    if (!value) return undefined;
    if (typeof value === 'object') return value;
    try {
      return JSON.parse(value); // parse string into object
    } catch (e) {
      return {}; // fallback if invalid JSON
    }
  })
  filters?: Record<string, any>; // e.g. { status: "published", author_id: 5 }

  @IsOptional()
  @Transform(({ value }) => {
    if (!value) return undefined;
    // support multiple sorts: "title:asc,created_at:desc"
    return value.split(',').map((s: string) => {
      const [field, direction] = s.trim().split(':');
      return { field, direction: direction?.toUpperCase() === 'DESC' ? 'DESC' : 'ASC' };
    });
  })
  sort?: { field: string; direction: 'ASC' | 'DESC' }[];
}