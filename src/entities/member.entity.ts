import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('members', { schema: 'innovaccer' })
@Index('index_member_key', ['memberKey'])
export class Member {
  @PrimaryGeneratedColumn({ type: 'int', name: 'id' })
  id: number;

  @Column({ type: 'varchar', name: 'tenant', length: 255 })
  tenant: string;

  @Column({ type: 'varchar', name: 'member_key', length: 255 })
  memberKey: string;

  @Column({ type: 'varchar', name: 'first_name', length: 255 })
  firstName: string;

  @Column({ type: 'varchar', name: 'last_name', length: 255 })
  lastName: string;

  @Column({ type: 'varchar', name: 'sex', length: 255 })
  sex: string;

  @Column({ type: 'int', name: 'birth_year' })
  birthYear: number;

  @Column({ type: 'varchar', name: 'preferred_language', length: 255 })
  preferredLanguage: string;

  @Column({ type: 'varchar', name: 'phone', length: 255 })
  phone: string;

  @Column({ type: 'varchar', name: 'birth_care_manageryear', length: 255 })
  careManager: string;

  @Column({ type: 'varchar', name: 'risk_level', length: 255 })
  riskLevel: string;

  @Column({ type: 'varchar', name: 'open_gaps', length: 255 })
  openGaps: string;

  @Column({ type: 'varchar', name: 'last_contact_at', length: 255 })
  lastContactAt: string;

  @Column({ type: 'varchar', name: 'deceased_date', length: 255 })
  deceasedDate: string;

  @Column({ type: 'varchar', name: 'last_contact_outcome', length: 255 })
  lastContactOutcome: string;

  @Column({ type: 'varchar', name: 'outreach_opt_out', length: 255 })
  outreachOptOut: string;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'processed_at', nullable: true })
  processedAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;

  @BeforeInsert()
  setDatesBeforeInsert() {
    const now = new Date();
    this.createdAt = now;
    this.updatedAt = now;
  }
}
