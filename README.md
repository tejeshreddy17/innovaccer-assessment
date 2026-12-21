# Innovaccer Assessment

A [NestJS](https://nestjs.com) REST API backed by MySQL (TypeORM), with Swagger docs.

## Prerequisites

- Node.js 22+ (uses ESM and `process.loadEnvFile`)
- npm, plus [Yarn](https://yarnpkg.com) (the `migration:*` scripts call `yarn build` internally)
- Docker (with Docker Compose) for the local MySQL database

## Run locally

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example file and adjust it if needed:

```bash
cp env.example .env
```

| Variable            | Description                           | Default in `env.example` |
| ------------------- | ------------------------------------- | ------------------------ |
| `DATABASE_HOST`     | MySQL host                            | `localhost`              |
| `DATABASE_PORT`     | Host port the MySQL container exposes | `3400`                   |
| `DATABASE_USERNAME` | MySQL user                            | `root`                   |
| `DATABASE_PASSWORD` | MySQL password (root password)        | `secret`                 |
| `DATABASE_NAME`     | Database name                         | `innovaccer`             |
| `PORT` (optional)   | Port the API listens on               | `3000`                   |

### 3. Start the database

```bash
docker compose up innovaccer-db -d
```

This starts MySQL 8.1 in a container named `innovaccer-db`, using the values from `.env`.
SQL files placed in `seed-data/innovaccer/` run automatically the first time the container is created.

Wait a few seconds for MySQL to finish initialising before starting the app.

To reset the database (deletes all data) and start it again:

```bash
docker compose rm innovaccer-db -s -f -v
docker compose up innovaccer-db -d
```

### 4. Run database migrations

```bash
npm run migration:run
```

### 5. Start the API

```bash
# watch mode (recommended for development)
npm run start:dev

# or a single run
npm run start
```

The API is available at <http://localhost:3000> (or the `PORT` you set).

### 6. Open the API docs

Swagger UI: <http://localhost:3000/api-docs/app>

## Production build

```bash
npm run build
npm run start:prod
```

## Database migrations

```bash
yarn migration:generate <MigrationName>   # generate from entity changes
yarn migration:create <MigrationName>     # create an empty migration
yarn migration:run                        # apply migrations
yarn migration:revert                     # revert the last migration
```

New migrations are always written to `src/db/migrations/`, so they are compiled into `dist/db/migrations/` and picked up by `migration:run`.

## linting

```bash
npm run lint        # oxlint
npm run format      # prettier
```

## Troubleshooting

- **Cannot connect to the database:** check that the container is running (`docker ps`) and that `DATABASE_HOST` / `DATABASE_PORT` in `.env` match the port mapping.
- **Port already in use:** change `DATABASE_PORT` in `.env` (database) or set `PORT` (API), then restart.
- **Access denied for user:** the root password is set only when the container is first created. If you change `DATABASE_PASSWORD`, reset the database as described above.
