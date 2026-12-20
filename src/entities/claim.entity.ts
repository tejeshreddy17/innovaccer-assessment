import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('claims', { schema: 'innovaccer' })
export class Claim {
  @PrimaryGeneratedColumn({ type: 'int', name: 'id' })
  id: number;

  @Column({ type: 'varchar', name: 'member_key', length: 255 })
  memberKey: string;

  @Column({ type: 'varchar', name: 'code', length: 255 })
  code: string;

  @Column({ type: 'datetime', name: 'service_date' })
  serviceDate: Date;

  @Column({ type: 'datetime', name: 'received_date' })
  receivedDate: Date;

  @Column({ type: 'text', name: 'note' })
  note: string;

  @Column({ type: 'varchar', name: 'status', length: 255, default: 'Pending' })
  status: 'Pending' | 'Processed' | 'Failed';

  @Column({
    type: 'datetime',
    name: 'created_at',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  @Column({
    type: 'datetime',
    name: 'updated_at',
    default: () => 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}
