import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddColumnsToGoldenRecords1797824967264 implements MigrationInterface {
  name = 'AddColumnsToGoldenRecords1797824967264';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`golden_record\` ADD \`first_name\` varchar(255) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`golden_record\` ADD \`last_name\` varchar(255) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`golden_record\` ADD \`sex\` varchar(255) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`golden_record\` ADD \`birth_year\` int NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`golden_record\` ADD \`preferred_language\` varchar(255) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`golden_record\` ADD \`phone\` varchar(255) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`golden_record\` ADD \`risk_level\` varchar(255) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`members\` ADD \`schema_version\` varchar(255) NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`members\` DROP COLUMN \`schema_version\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`golden_record\` DROP COLUMN \`risk_level\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`golden_record\` DROP COLUMN \`phone\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`golden_record\` DROP COLUMN \`preferred_language\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`golden_record\` DROP COLUMN \`birth_year\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`golden_record\` DROP COLUMN \`sex\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`golden_record\` DROP COLUMN \`last_name\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`golden_record\` DROP COLUMN \`first_name\``,
    );
  }
}
