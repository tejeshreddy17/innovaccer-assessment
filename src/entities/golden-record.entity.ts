import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('golden_record')
export class GoldenRecord {
  @PrimaryGeneratedColumn({ type: 'int', name: 'id' })
  id: number;

  @Column({ type: 'varchar', name: 'member_key', length: 255 })
  memberKey: string;

  @Column({ type: 'varchar', name: 'tenant', length: 255 })
  tenant: string;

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
  lastContactAt: Date;

  @Column({ type: 'datetime', name: 'deceased_date', nullable: true })
  deceasedDate?: Date | null;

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
