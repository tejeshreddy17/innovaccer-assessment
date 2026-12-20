import { DataSource, Logger } from 'typeorm';

// Used only by the TypeORM CLI (migration:generate / migration:run).
// Load .env, since the CLI doesn't go through Nest's ConfigModule.
try {
  process.loadEnvFile();
} catch {
  // no .env file: rely on real environment variables
}

// The TypeORM CLI forces `logging: ['query', 'error', 'schema']` on migration
// commands, overriding `logging: false`. A custom logger is left untouched.
const cliLogger: Logger = {
  logQuery() {},
  logSchemaBuild(message) {
    console.log(message);
  },
  logQuerySlow() {},
  logQueryError(error, query, parameters) {
    console.error('Query failed:', query, parameters ?? [], error);
  },
  logMigration(message) {
    console.log(message);
  },
  log(level, message) {
    if (level === 'warn') console.warn(message);
  },
};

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
  logging: false,
  logger: cliLogger,
});
