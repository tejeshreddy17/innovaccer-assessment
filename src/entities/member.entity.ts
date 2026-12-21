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

  @Column({ type: 'datetime', name: 'last_contact_at', nullable: true })
  lastContactAt: Date | null;

  @Column({ type: 'datetime', name: 'deceased_date', nullable: true })
  deceasedDate?: Date | null;

  @Column({
    type: 'varchar',
    name: 'schema_version',
    length: 255,
    nullable: true,
  })
  schemaVersion: string | null;

  @Column({
    type: 'varchar',
    name: 'last_contact_outcome',
    length: 255,
    nullable: true,
  })
  lastContactOutcome: string;

  @Column({
    type: 'varchar',
    name: 'outreach_opt_out',
    length: 255,
    nullable: true,
  })
  outreachOptOut: string;

  @Column('datetime', { name: 'source_updated_at', nullable: true })
  sourceUpdatedAt: Date;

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

  @BeforeUpdate()
  setDatesBeforeUpdate() {
    this.updatedAt = new Date();
  }

  @Column({ type: 'varchar', name: 'status', length: 255, default: 'Pending' })
  status: 'Pending' | 'Processed' | 'Failed';
}
