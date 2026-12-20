import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateMemberTable1797767015351 implements MigrationInterface {
    name = 'CreateMemberTable1797767015351'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`members\` (\`id\` int NOT NULL AUTO_INCREMENT, \`tenant\` varchar(255) NOT NULL, \`member_key\` varchar(255) NOT NULL, \`first_name\` varchar(255) NOT NULL, \`last_name\` varchar(255) NOT NULL, \`sex\` varchar(255) NOT NULL, \`birth_year\` int NOT NULL, \`preferred_language\` varchar(255) NOT NULL, \`phone\` varchar(255) NOT NULL, \`birth_care_manageryear\` varchar(255) NOT NULL, \`risk_level\` varchar(255) NOT NULL, \`open_gaps\` varchar(255) NOT NULL, \`last_contact_at\` varchar(255) NOT NULL, \`last_contact_outcome\` varchar(255) NOT NULL, \`outreach_opt_out\` varchar(255) NOT NULL, \`created_at\` datetime NOT NULL, \`processed_at\` datetime NULL, \`updated_at\` datetime NOT NULL, INDEX \`index_member_key\` (\`member_key\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`ingestion_records\` DROP COLUMN \`member_key\``);
        await queryRunner.query(`ALTER TABLE \`ingestion_records\` DROP COLUMN \`tenant\``);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`ingestion_records\` ADD \`tenant\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`ingestion_records\` ADD \`member_key\` varchar(255) NOT NULL`);
        await queryRunner.query(`DROP INDEX \`index_member_key\` ON \`members\``);
        await queryRunner.query(`DROP TABLE \`members\``);
    }

}
