import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('golden_record')
export class GoldenRecord {
  @PrimaryGeneratedColumn({ type: 'int', name: 'id' })
  id: number;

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

  @Column({ type: 'varchar', name: 'member_key', length: 255 })
  memberKey: string;

  @Column({ type: 'varchar', name: 'tenant', length: 255 })
  tenant: string;

  @Column({ type: 'varchar', name: 'risk_level', length: 255 })
  riskLevel: string;

  @Column({
    type: 'varchar',
    name: 'care_manager',
    length: 255,
    nullable: true,
  })
  careManager: string;

  @Column({ type: 'varchar', name: 'open_gaps', length: 255, nullable: true })
  openGaps: string;

  @Column({ type: 'varchar', name: 'close_gaps', length: 255, nullable: true })
  closeGaps: string;

  @Column({ type: 'datetime', name: 'last_contact_at', nullable: true })
  lastContactAt: Date | null;

  @Column({ type: 'datetime', name: 'deceased_date', nullable: true })
  deceasedDate?: Date | null;

  @Column({ type: 'datetime', name: 'source_updated_at', nullable: true })
  sourceUpdatedAt?: Date | null;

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

  @Column({ type: 'int', name: 'priority_score', nullable: true })
  priorityScore?: number | null;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;
}
