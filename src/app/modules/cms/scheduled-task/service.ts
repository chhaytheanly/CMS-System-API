import Page from '@/app/models/cms/page/page.model';
import ScheduledTask from '@/app/models/cms/scheduled-task.model';
import { Injectable, BadRequestException } from '@nestjs/common';
import { Op } from 'sequelize';

@Injectable()
export class ScheduleService {

  async schedulePublish(entity_type: string, id: number, datetime: Date) {
    return ScheduledTask.create({ entity_type, entity_id: id, action: 'publish', execute_at: datetime });
  }

  async scheduleUnpublish(entity_type: string, id: number, datetime: Date) {
    return ScheduledTask.create({ entity_type, entity_id: id, action: 'unpublish', execute_at: datetime });
  }

  async executeScheduledTasks() {
    const now = new Date();
    const tasks = await ScheduledTask.findAll({
      where: { executed: false, execute_at: { [Op.lte]: now } },
    });

    for (const task of tasks) {
      try {
        switch (task.entity_type) {
          case 'page':
            const page = await Page.findByPk(task.entity_id);
            if (page) await page.update({ status: task.action === 'publish' ? 'published' : 'draft' });
            break;
          default:
            throw new BadRequestException(`Unknown entity type: ${task.entity_type}`);
        }
        await task.update({ executed: true });
      } catch (err) {
        console.error(`Failed to execute task ${task.id}:`, err);
      }
    }
  }
}