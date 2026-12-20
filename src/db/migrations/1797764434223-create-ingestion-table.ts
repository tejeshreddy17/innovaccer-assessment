import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateIngestionTable1797764434223 implements MigrationInterface {
  name = 'CreateIngestionTable1797764434223';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`ingestion_records\` (\`id\` int NOT NULL AUTO_INCREMENT, \`payload\` text NOT NULL, \`status\` varchar(20) NOT NULL DEFAULT 'Pending', \`created_at\` datetime NOT NULL, \`processed_at\` datetime NULL, \`updated_at\` datetime NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`ingestion_records\``);
  }
}
