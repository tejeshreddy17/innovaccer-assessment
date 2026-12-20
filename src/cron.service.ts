import { Injectable } from '@nestjs/common';
import { Cron, Interval } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { IngestionRecord } from './entities/ingestion-record.entity.js';
import { Repository } from 'typeorm';
import { Member } from './entities/member.entity.js';

@Injectable()
export class IngestMemberDataService {
  constructor(
    @InjectRepository(IngestionRecord)
    private ingestionRecord: Repository<IngestionRecord>,

    @InjectRepository(Member)
    private memberRepository: Repository<Member>,
  ) {}

  @Interval(1000)
  async ingestMemberData() {
    const ingestionRecords = await this.ingestionRecord.find({
      where: {
        status: 'Pending',
      },
      take: 100,
      order: {
        createdAt: 'ASC',
      },
    });

    type payload1 = {
      member_key: string;
      first_name: string;
      last_name: string;
      sex: string;
      birth_year: number;
      preferred_language: string;
      phone: string;
      care_manager: string;
      risk_level: string;
      open_gaps: string[];
      last_contact_at: string;
      last_contact_outcome: string;
      outreach_opt_out: string;
      deceased_date: any;
    };

    type payload2 = {
      member_key: string;
      code: string;
      service_date: string;
      received_date: string;
      note: string;
    };

    for (const ingestionRecord of ingestionRecords) {
      if (ingestionRecord.tenant === 'Source-1') {
        const payload = ingestionRecord.payload as unknown as payload1;

        const member = new Member();

        member.memberKey = payload.member_key;
        member.firstName = payload.first_name;
        member.lastName = payload.last_name;
        member.sex = payload.sex;
        member.birthYear = payload.birth_year;
        member.preferredLanguage = payload.preferred_language;
        member.phone = payload.phone;
        member.careManager = payload.care_manager;
        member.riskLevel = payload.risk_level;
        member.openGaps = JSON.stringify(payload.open_gaps);
        member.lastContactAt = payload.last_contact_at;
        member.lastContactOutcome = payload.last_contact_outcome;
        member.outreachOptOut = payload.outreach_opt_out;
        member.deceasedDate = payload.deceased_date;

        await this.memberRepository.save(member);

        ingestionRecord.status = 'Processed';
      } else if (ingestionRecord.tenant === 'Source-2') {
        // const payload = ingestionRecord.payload as unknown as payload2;

        // const member = new Member();

        // member.memberKey = payload.member_key;
        // member.code = payload.code;
        // member.serviceDate = payload.service_date;
        // member.receivedDate = payload.received_date;
      }
    }
  }
}
