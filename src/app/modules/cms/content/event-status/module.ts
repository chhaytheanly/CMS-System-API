import { Module } from '@nestjs/common';
import { EventStatusService } from './service';
import { EventStatusController } from './controller';

@Module({
    providers: [EventStatusService],
    controllers: [EventStatusController],
})
export class EventStatusModule {}