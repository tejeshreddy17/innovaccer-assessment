import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('/healthz')
  @ApiBearerAuth()
  async getHealth(): Promise<{ msg: string }> {
    return await this.appService.getHealth();
  }

  @Get('/readyz')
  @ApiBearerAuth()
  async getStatus(): Promise<{ msg: string }> {
    return await this.appService.getStatus();
  }
}
