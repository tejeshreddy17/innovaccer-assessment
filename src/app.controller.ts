import { Controller, Get, Post, Query } from '@nestjs/common';
import { AppService } from './app.service.js';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { GoldenRecord } from './entities/golden-record.entity.js';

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
  @Get('/look-up')
  async lookup(
    @Query('memberKey') memberKey: string,
  ): Promise<GoldenRecord | null> {
    return await this.appService.lookupMember(memberKey);
  }

  @ApiBearerAuth()
  @ApiTags('LookUp')
  @Get('/look-up-by-care-manager')
  async lookupByCareManager(
    @Query('careManager') careManager: string,
  ): Promise<GoldenRecord[] | []> {
    return await this.appService.lookupByCareManager(careManager);
  }

  @ApiBearerAuth()
  @ApiTags('Status')
  @Get('/status')
  async status() {
    return await this.appService.status();
  }

  @ApiBearerAuth()
  @ApiTags('Priority')
  @Get('/priority')
  async priority(@Query('count') count: string): Promise<GoldenRecord[] | []> {
    return await this.appService.lookupPriorityMembers(parseInt(count));
  }
}
