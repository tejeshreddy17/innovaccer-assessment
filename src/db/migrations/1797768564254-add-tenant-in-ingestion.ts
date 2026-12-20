import { MigrationInterface, QueryRunner } from "typeorm";

export class AddTenantInIngestion1797768564254 implements MigrationInterface {
    name = 'AddTenantInIngestion1797768564254'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`ingestion_records\` ADD \`tenant\` varchar(255) NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`ingestion_records\` DROP COLUMN \`tenant\``);
    }

}
