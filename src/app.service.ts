import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Repository } from 'typeorm';
import { IngestionRecord } from './entities/ingestion-record.entity.js';

@Injectable()
export class AppService {
  constructor(
    @InjectRepository(IngestionRecord)
    private ingestionRecord: Repository<IngestionRecord>,
  ) {}
  async getHealth(): Promise<{ msg: string }> {
    return { msg: 'Server is running' };
  }

  async getStatus(): Promise<{ msg: string }> {
    return { msg: 'Server is healthy and ready to ingest' };
  }

  async ingestSampleData(): Promise<{ msg: string }> {
    const filePath1 = join(
      process.cwd(),
      'src',
      'seed-data',
      'members_page_1.json',
    );

    const filePath2 = join(
      process.cwd(),
      'src',
      'seed-data',
      'members_page_1.json',
    );

    const filePath3 = join(
      process.cwd(),
      'src',
      'seed-data',
      'recent_claims.json',
    );

    const ingestionData1 = await readFile(filePath1, 'utf-8');
    const ingestionData2 = await readFile(filePath2, 'utf-8');
    const ingestionData3 = await readFile(filePath3, 'utf-8');

    const totalIngestionData = [
      ...JSON.parse(ingestionData1).data,
      ...JSON.parse(ingestionData2).data,
    ];

    const ingestionRecords: IngestionRecord[] = [];

    for (const data of totalIngestionData) {
      const ingestionRecord = new IngestionRecord();

      ingestionRecord.payload = JSON.stringify(data);
      ingestionRecord.createdAt = new Date();
      ingestionRecord.tenant = 'Source-1';

      ingestionRecords.push(ingestionRecord);
    }

    for (const claim of JSON.parse(ingestionData3).data) {
      const ingestionRecord = new IngestionRecord();
      ingestionRecord.payload = JSON.stringify(claim);
      ingestionRecord.createdAt = new Date();
      ingestionRecord.tenant = 'Source-2';

      ingestionRecords.push(ingestionRecord);
    }

    await this.ingestionRecord.save(ingestionRecords);

    return { msg: 'Server is healthy and ready to ingest' };
  }
}
