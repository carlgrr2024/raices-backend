// src/app.controller.ts
import { Controller, Get } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { InjectDataSource } from '@nestjs/typeorm';

@Controller()
export class AppController {
  constructor(@InjectDataSource('railwayConnection') private dataSource: DataSource) {}

  @Get('test-db')
  async testDatabase() {
    try {
      const result = await this.dataSource.query('SELECT NOW()'); // consulta simple
      return { status: 'OK', time: result[0] };
    } catch (err) {
      return { status: 'ERROR', message: err.message };
    }
  }
}
