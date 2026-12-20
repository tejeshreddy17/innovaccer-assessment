import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { IngestionRecord } from './entities/ingestion-record.entity.js';
import { IngestMemberDataService } from './cron.service.js';
import { Member } from './entities/member.entity.js';
import { Claim } from './entities/claim.entity.js';
import { GoldenRecord } from './entities/golden-record.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([IngestionRecord, Member, Claim, GoldenRecord]),
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory(config: ConfigService) {
        return {
          type: 'mysql',
          host: config.get<string>('DATABASE_HOST'),
          port: Number(config.get('DATABASE_PORT', 3306)),
          username: config.get<string>('DATABASE_USERNAME'),
          password: config.get<string>('DATABASE_PASSWORD'),
          database: config.get<string>('DATABASE_NAME'),
          extra: { allowPublicKeyRetrieval: true },
          entities: ['dist/**/*.entity.js'], // This is used for yarn migration:generate
          migrations: ['dist/db/migrations/*.js'],
          logging: false,
        };
      },
    }),
  ],
  controllers: [AppController],
  providers: [AppService, IngestMemberDataService],
})
export class AppModule {}
