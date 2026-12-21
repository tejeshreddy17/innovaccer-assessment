import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddColumnsToGoldenRecords1797825496113 implements MigrationInterface {
  name = 'AddColumnsToGoldenRecords1797825496113';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`golden_record\` ADD \`schema_version\` varchar(255) NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`golden_record\` DROP COLUMN \`schema_version\``,
    );
  }
}
