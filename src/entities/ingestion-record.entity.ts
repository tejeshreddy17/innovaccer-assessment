import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('ingestion_records', { schema: 'innovaccer' })
export class IngestionRecord {
  @PrimaryGeneratedColumn({ type: 'int', name: 'id' })
  id: number;

  @Column({ type: 'text', name: 'payload' })
  payload: string;

  @Column({ type: 'varchar', length: 20, name: 'status', default: 'Pending' })
  status: 'Pending' | 'Processed' | 'Duplicate';

  @Column({ type: 'varchar', name: 'tenant', length: 255, nullable: true })
  tenant: string;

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
  setDateBeforeUpdate() {
    this.updatedAt = new Date();
  }
}
