import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IngestionRecord } from './entities/ingestion-record.entity.js';
import { Repository } from 'typeorm';
import { Member } from './entities/member.entity.js';
import { Claim } from './entities/claim.entity.js';
import { Interval } from '@nestjs/schedule';
import { GoldenRecord } from './entities/golden-record.entity.js';

@Injectable()
export class IngestMemberDataService {
  constructor(
    @InjectRepository(IngestionRecord)
    private ingestionRecordRepository: Repository<IngestionRecord>,

    @InjectRepository(Member)
    private memberRepository: Repository<Member>,

    @InjectRepository(Claim)
    private claimRepository: Repository<Claim>,

    @InjectRepository(GoldenRecord)
    private goldenRecordRepository: Repository<GoldenRecord>,
  ) {}

  @Interval(2000)
  async ingestMemberData() {
    const ingestionRecords = await this.ingestionRecordRepository.find({
      where: {
        status: 'Pending',
      },
      take: 10,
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
        const payload = JSON.parse(
          ingestionRecord.payload,
        ) as unknown as payload1;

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
        member.lastContactAt = new Date(payload.last_contact_at);
        member.lastContactOutcome = payload.last_contact_outcome;
        member.outreachOptOut = payload.outreach_opt_out;
        member.deceasedDate = payload.deceased_date
          ? new Date(payload.deceased_date)
          : null;
        member.status = 'Pending';
        member.processedAt = new Date();
        member.updatedAt = new Date();
        member.tenant = ingestionRecord.tenant;

        await this.memberRepository.save(member);

        ingestionRecord.status = 'Processed';
        await this.ingestionRecordRepository.save(ingestionRecord);
      } else if (ingestionRecord.tenant === 'Source-2') {
        const payload = JSON.parse(
          ingestionRecord.payload,
        ) as unknown as payload2;

        const claim = new Claim();

        claim.memberKey = payload.member_key;
        claim.code = payload.code;
        claim.serviceDate = new Date(payload.service_date);
        claim.receivedDate = new Date(payload.received_date);
        claim.note = payload.note;
        claim.status = 'Pending';

        await this.claimRepository.save(claim);

        ingestionRecord.status = 'Processed';
        await this.ingestionRecordRepository.save(ingestionRecord);
      }
    }
  }

  @Interval(2000)
  async ingestGoldenRecordData() {
    const members = await this.memberRepository.find({
      where: {
        status: 'Pending',
      },
      take: 10,
      order: {
        createdAt: 'ASC',
      },
    });

    for (const member of members) {
      const memberKey = member.memberKey;

      const goldenRecord = await this.goldenRecordRepository.findOne({
        where: {
          memberKey,
        },
      });

      if (goldenRecord) {
        // we need to update the golden record with the new data
        goldenRecord.openGaps = member.openGaps;
        goldenRecord.lastContactAt =
          member.lastContactAt > goldenRecord.lastContactAt
            ? member.lastContactAt
            : goldenRecord.lastContactAt;
        goldenRecord.deceasedDate = member.deceasedDate ?? null;
        goldenRecord.lastContactOutcome =
          goldenRecord.lastContactOutcome !== member.lastContactOutcome
            ? member.lastContactOutcome
            : goldenRecord.lastContactOutcome;
        goldenRecord.updatedAt = new Date();
        await this.goldenRecordRepository.save(goldenRecord);

        member.status = 'Processed';
        await this.memberRepository.save(member);
      } else {
        // we need to create a new golden record
        const goldenRecord = new GoldenRecord();
        goldenRecord.memberKey = memberKey;
        goldenRecord.tenant = member.tenant;
        goldenRecord.openGaps = member.openGaps;
        goldenRecord.lastContactAt = member.lastContactAt;
        goldenRecord.deceasedDate = member.deceasedDate;
        goldenRecord.lastContactOutcome = member.lastContactOutcome;
        goldenRecord.createdAt = new Date();
        goldenRecord.updatedAt = new Date();
        goldenRecord.careManager = member.careManager;
        goldenRecord.priorityScore = this.calculatePriorityScore(
          member,
          new Date(),
        );
        await this.goldenRecordRepository.save(goldenRecord);

        member.status = 'Processed';
        await this.memberRepository.save(member);
      }

      await this.memberRepository.save(member);
    }

    const claims = await this.claimRepository.find({
      where: {
        status: 'Pending',
      },
      take: 10,
      order: {
        createdAt: 'ASC',
      },
    });

    for (const claim of claims) {
      const goldenRecord = await this.goldenRecordRepository.findOne({
        where: {
          memberKey: claim.memberKey,
        },
      });

      if (goldenRecord) {
        if (claim.note === 'closes_gap') {
          goldenRecord.openGaps = JSON.stringify(
            JSON.parse(goldenRecord.openGaps).filter(
              (code: string) => code !== claim.code,
            ),
          );
          goldenRecord.closeGaps = JSON.stringify([claim.code]);

          goldenRecord.updatedAt = new Date();
          await this.goldenRecordRepository.save(goldenRecord);

          claim.status = 'Processed';
          await this.claimRepository.save(claim);
        } else if (claim.note === 'informational') {
          claim.status = 'Processed';
          await this.claimRepository.save(claim);
        }
      } else {
        continue;
      }

      await this.claimRepository.save(claim);
      await this.goldenRecordRepository.save(goldenRecord);
    }
  }

  private calculatePriorityScore(member: Member, referenceDate: Date): number {
    const riskScores: Record<string, number> = {
      'Very High': 100,
      High: 75,
      Moderate: 50,
      Low: 25,
    };

    // Risk score
    let score = riskScores[member.riskLevel] ?? 0;

    // Unique remaining open care gaps
    score += new Set(JSON.parse(member.openGaps)).size * 10;

    // No recorded contact
    if (!member.lastContactAt) {
      return score + 20;
    }

    const daysSinceContact = Math.floor(
      (referenceDate.getTime() - new Date(member.lastContactAt).getTime()) /
        (1000 * 60 * 60 * 24),
    );

    // Contact recency score
    if (daysSinceContact >= 90) {
      score += 20;
    } else if (daysSinceContact >= 30) {
      score += 10;
    }

    return score;
  }
}
