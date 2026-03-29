import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { ScheduleService } from './service';

@Injectable()
export class ScheduleCron {
  constructor(private readonly scheduleService: ScheduleService) {}

  @Cron(CronExpression.EVERY_MINUTE)
  async handleCron() {
    console.log("Trigger handle schedule task.")
    await this.scheduleService.executeScheduledTasks();
  }
}