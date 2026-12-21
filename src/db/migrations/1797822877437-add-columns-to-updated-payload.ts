import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddColumnsToUpdatedPayload1797822877437 implements MigrationInterface {
  name = 'AddColumnsToUpdatedPayload1797822877437';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`golden_record\` ADD \`source_updated_at\` datetime NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`members\` ADD \`source_updated_at\` datetime NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`members\` DROP COLUMN \`source_updated_at\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`golden_record\` DROP COLUMN \`source_updated_at\``,
    );
  }
}
