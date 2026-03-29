import { Injectable } from '@nestjs/common';
import { Sequelize } from 'sequelize-typescript';

@Injectable()
export class DashboardService {
  constructor(private sequelize: Sequelize) {}

  async getOverview() {
    return "abd";
  }
}