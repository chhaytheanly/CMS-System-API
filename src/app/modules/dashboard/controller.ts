import { Controller, Get } from '@nestjs/common';
import { DashboardService } from './service';

@Controller()
export class DashboardController {
    constructor(private readonly dashboardService: DashboardService) { }

    @Get('overview')
    async getOverview() {
        return this.dashboardService.getOverview();
    }
}