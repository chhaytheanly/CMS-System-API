import { Module } from '@nestjs/common';
import { ScheduleService } from './service';
import { ScheduleCron } from './cron';
import { ScheduleController } from './controller';
import { ScheduleModule } from '@nestjs/schedule';

@Module({
    imports: [
        ScheduleModule.forRoot()  // <<<<<< initialize scheduler
    ],
    providers: [ScheduleService, ScheduleCron],
    controllers: [ScheduleController],
    exports: [ScheduleService, ScheduleCron],
})
export class ScheduleTasksModule { }