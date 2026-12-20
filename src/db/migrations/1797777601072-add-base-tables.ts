import { MigrationInterface, QueryRunner } from "typeorm";

export class AddBaseTables1797777601072 implements MigrationInterface {
    name = 'AddBaseTables1797777601072'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`claims\` (\`id\` int NOT NULL AUTO_INCREMENT, \`member_key\` varchar(255) NOT NULL, \`code\` varchar(255) NOT NULL, \`service_date\` datetime NOT NULL, \`received_date\` datetime NOT NULL, \`note\` text NOT NULL, \`status\` varchar(255) NOT NULL DEFAULT 'Pending', \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`golden_record\` (\`id\` int NOT NULL AUTO_INCREMENT, \`member_key\` varchar(255) NOT NULL, \`tenant\` varchar(255) NOT NULL, \`care_manager\` varchar(255) NULL, \`open_gaps\` varchar(255) NULL, \`close_gaps\` varchar(255) NULL, \`last_contact_at\` datetime NULL, \`deceased_date\` datetime NULL, \`last_contact_outcome\` varchar(255) NULL, \`priority_score\` int NULL, \`created_at\` datetime NOT NULL, \`updated_at\` datetime NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`ingestion_records\` (\`id\` int NOT NULL AUTO_INCREMENT, \`payload\` text NOT NULL, \`status\` varchar(20) NOT NULL DEFAULT 'Pending', \`tenant\` varchar(255) NULL, \`created_at\` datetime NOT NULL, \`processed_at\` datetime NULL, \`updated_at\` datetime NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`members\` (\`id\` int NOT NULL AUTO_INCREMENT, \`tenant\` varchar(255) NOT NULL, \`member_key\` varchar(255) NOT NULL, \`first_name\` varchar(255) NOT NULL, \`last_name\` varchar(255) NOT NULL, \`sex\` varchar(255) NOT NULL, \`birth_year\` int NOT NULL, \`preferred_language\` varchar(255) NOT NULL, \`phone\` varchar(255) NOT NULL, \`birth_care_manageryear\` varchar(255) NOT NULL, \`risk_level\` varchar(255) NOT NULL, \`open_gaps\` varchar(255) NOT NULL, \`last_contact_at\` datetime NULL, \`deceased_date\` datetime NULL, \`last_contact_outcome\` varchar(255) NULL, \`outreach_opt_out\` varchar(255) NULL, \`created_at\` datetime NOT NULL, \`processed_at\` datetime NULL, \`updated_at\` datetime NOT NULL, \`status\` varchar(255) NOT NULL DEFAULT 'Pending', INDEX \`index_member_key\` (\`member_key\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX \`index_member_key\` ON \`members\``);
        await queryRunner.query(`DROP TABLE \`members\``);
        await queryRunner.query(`DROP TABLE \`ingestion_records\``);
        await queryRunner.query(`DROP TABLE \`golden_record\``);
        await queryRunner.query(`DROP TABLE \`claims\``);
    }

}
