import { IsString, IsInt, IsNotEmpty, IsDateString } from 'class-validator';

export class ScheduleTaskDto {
  @IsString()
  @IsNotEmpty()
  entity_type: string; // content | page | etc.

  @IsInt()
  entity_id: number;

  @IsDateString()
  execute_at: string; // ISO string
}