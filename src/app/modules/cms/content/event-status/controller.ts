import { Controller, Post, Get } from '@nestjs/common';
import { EventStatusService } from './service';

@Controller()
export class EventStatusController {
  constructor(
    private readonly eventStatusService: EventStatusService,
  ) {}

  @Post('test-update-status')
  async testUpdateEventStatuses() {
    try {
      await this.eventStatusService.updateEventStatusesManually();
      return { 
        success: true, 
        message: 'Event statuses updated successfully' 
      };
    } catch (error) {
      return { 
        success: false, 
        message: error.message 
      };
    }
  }

  @Get('test')
  async getTestEvents() {
    return { message: 'Test endpoint working' };
  }
}