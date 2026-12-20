import { Controller, Get, Post } from '@nestjs/common';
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

  /*
   * Use this API to ingest the sample data. Upon clicking this ingest the sample data into the staging area.
   */
  @ApiBearerAuth()
  @ApiTags('Ingestion')
  @Post('/ingest')
  async ingestSampleData(): Promise<{ msg: string }> {
    return await this.appService.ingestSampleData();
  }

  /*
   * Use this API to ingest the sample data. Upon clicking this ingest the sample data into the staging area.
   */
  @ApiBearerAuth()
  @ApiTags('LookUp')
  @Post('/look-up')
  async lookup(): Promise<{ msg: string }> {
    return await this.appService.ingestSampleData();
  }
}
