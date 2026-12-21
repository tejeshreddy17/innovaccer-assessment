import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Not, Repository } from 'typeorm';
import { IngestionRecord } from './entities/ingestion-record.entity.js';
import { GoldenRecord } from './entities/golden-record.entity.js';
import { Member } from './entities/member.entity.js';
import { Claim } from './entities/claim.entity.js';

@Injectable()
export class AppService {
  constructor(
    @InjectRepository(IngestionRecord)
    private ingestionRecord: Repository<IngestionRecord>,

    @InjectRepository(GoldenRecord)
    private goldenRecordRepository: Repository<GoldenRecord>,

    @InjectRepository(Member)
    private memberRepository: Repository<Member>,

    @InjectRepository(Claim)
    private claimRepository: Repository<Claim>,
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
      'members_page_2.json',
    );

    const filePath3 = join(
      process.cwd(),
      'src',
      'seed-data',
      'recent_claims.json',
    );

    const filePath4 = join(
      process.cwd(),
      'src',
      'seed-data',
      'members_v2_sample.json',
    );

    const ingestionData1 = await readFile(filePath1, 'utf-8');
    const ingestionData2 = await readFile(filePath2, 'utf-8');
    const ingestionData3 = await readFile(filePath3, 'utf-8');

    const ingestionData4 = await readFile(filePath4, 'utf-8');

    const totalIngestionData = [
      ...JSON.parse(ingestionData1).data,
      ...JSON.parse(ingestionData2).data,
      ...JSON.parse(ingestionData4).data.map((record: any) => {
        return {
          ...record,
          schema_version: JSON.parse(ingestionData4).schema_version,
        };
      }),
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

    return { msg: 'Data ingested successfully' };
  }

  async lookupMember(memberKey: string): Promise<GoldenRecord | null> {
    const goldenRecord = await this.goldenRecordRepository.findOne({
      where: {
        memberKey,
      },
    });

    if (!goldenRecord) {
      return null;
    }

    if (goldenRecord.deceasedDate && goldenRecord.deceasedDate < new Date()) {
      (goldenRecord as unknown as any)['isDeceased'] = `${'Yes'}`;
    } else {
      (goldenRecord as unknown as any)['isDeceased'] = `${'No'}`;
    }

    return goldenRecord;
  }

  async lookupByCareManager(careManager: string): Promise<GoldenRecord[] | []> {
    const goldenRecords = await this.goldenRecordRepository.find({
      where: {
        careManager,
      },
    });

    return goldenRecords.map((goldenRecord) => {
      return {
        ...goldenRecord,
        isDeceased:
          goldenRecord.deceasedDate && goldenRecord.deceasedDate < new Date()
            ? 'Yes'
            : 'No',
      };
    });
  }

  async status(): Promise<{
    ingestionPending: number;
    ingestionProcessed: number;
    membersPending: number;
    membersProcessed: number;
    claimsPending: number;
    claimsProcessed: number;
  }> {
    const ingestionPending = await this.ingestionRecord.count({
      where: {
        status: 'Pending',
      },
    });

    const ingestionProcessed = await this.ingestionRecord.count({
      where: {
        status: 'Processed',
      },
    });

    const membersPending = await this.memberRepository.count({
      where: {
        status: 'Pending',
      },
    });

    const claimsPending = await this.claimRepository.count({
      where: {
        status: 'Pending',
      },
    });

    const claimsProcessed = await this.claimRepository.count({
      where: {
        status: 'Processed',
      },
    });

    const membersProcessed = await this.memberRepository.count({
      where: {
        status: 'Processed',
      },
    });

    return {
      ingestionPending,
      ingestionProcessed,
      membersPending,
      membersProcessed,
      claimsPending,
      claimsProcessed,
    };
  }

  async lookupPriorityMembers(count: number): Promise<GoldenRecord[] | []> {
    const goldenRecords = await this.goldenRecordRepository.find({
      order: {
        priorityScore: 'DESC',
      },
      take: count,
    });

    return goldenRecords;
  }
}
