import { DataSource } from 'typeorm';

// Used only by the TypeORM CLI (migration:generate / migration:run).
// Load .env, since the CLI doesn't go through Nest's ConfigModule.
try {
  process.loadEnvFile();
} catch {
  // no .env file: rely on real environment variables
}

export default new DataSource({
  type: 'mysql',
  host: process.env.DATABASE_HOST,
  port: Number(process.env.DATABASE_PORT ?? 3306),
  username: process.env.DATABASE_USERNAME,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  extra: { allowPublicKeyRetrieval: true },
  entities: ['dist/**/*.entity.js'],
  migrations: ['dist/db/migrations/*.js'],
});
