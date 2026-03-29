import { Controller, Post, Body, Param, ParseIntPipe, Get } from '@nestjs/common';
import { ScheduleService } from './service';
import { ScheduleTaskDto } from './dto';

@Controller()
export class ScheduleController {
  constructor(private readonly scheduleService: ScheduleService) {}

  @Post('publish')
  async schedulePublish(@Body() body: ScheduleTaskDto) {
    return this.scheduleService.schedulePublish(body.entity_type, body.entity_id, new Date(body.execute_at));
  }

  @Post('unpublish')
  async scheduleUnpublish(@Body() body: ScheduleTaskDto) {
    return this.scheduleService.scheduleUnpublish(body.entity_type, body.entity_id, new Date(body.execute_at));
  }

  // Manual execution endpoint
  @Post('execute')
  async executeTasks() {
    await this.scheduleService.executeScheduledTasks();
    return { message: 'Scheduled tasks executed' };
  }
}