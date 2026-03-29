import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { Sequelize } from 'sequelize-typescript';

@Injectable()
export class EventStatusService {
  private readonly logger = new Logger(EventStatusService.name);

  constructor(private readonly sequelize: Sequelize) {}

  // Run every day at midnight
  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async updateEventStatuses() {
    this.logger.log('Starting event status update...');

    try {
      // Update events that should be "past"
      const [, pastMeta]: any = await this.sequelize.query(`
        UPDATE cms_system_seeder.events 
        SET is_virtual = 'past' 
        WHERE event_date < CURRENT_DATE 
        AND is_virtual = 'upcoming'
      `);

      // Update events that should be "upcoming" (in case dates were changed)
      const [, upcomingMeta]: any = await this.sequelize.query(`
        UPDATE cms_system_seeder.events 
        SET is_virtual = 'upcoming' 
        WHERE event_date >= CURRENT_DATE 
        AND is_virtual = 'past'
      `);

      const pastCount = pastMeta?.rowCount ?? pastMeta?.affectedRows ?? 0;
      const upcomingCount = upcomingMeta?.rowCount ?? upcomingMeta?.affectedRows ?? 0;

      this.logger.log(`Updated ${pastCount} events to 'past' and ${upcomingCount} events to 'upcoming'`);
    } catch (error) {
      this.logger.error('Failed to update event statuses:', error);
    }
  }
  async updateEventStatusesManually() {
    return this.updateEventStatuses();
  }
}