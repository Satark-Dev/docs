# Local Setup

Step-by-step guide to run Satark AI on your machine.

## 1. Clone the Monorepo

```bash
git clone <satark-ai-repo-url>
cd satark-ai
```

## 2. Install Dependencies

```bash
corepack enable
pnpm install
```

## 3. Start Infrastructure

From the monorepo root, start Docker services:

```bash
docker compose up -d
```

This brings up (among others):

- **PostgreSQL** (pgvector) on port `5433`
- **Kafka** + Kafka UI
- **Neo4j** on ports `7474` / `7687`
- **Redis**, **MongoDB**
- **HashiCorp Vault** (regional instances)
- **DataBunker** for PII vaulting
- **Jackson** (BoxyHQ) for SSO

!!! tip
    See `docker-compose.yml` in the monorepo root for the full service list and ports.

## 4. Initialize Vault

Vault must be initialized and unsealed before the API can read secrets. Follow the vault setup guide in the monorepo (`vault/README.md`).

## 5. Configure Environment Variables

Copy example env files and fill in values for each app:

```bash
# API
cp apps/api/.env.example apps/api/.env

# Web
touch apps/web/.env.local
```

Key variables:

| App | Variable | Example |
|-----|----------|---------|
| API | `CORE_DB_HOST` | `localhost` |
| API | `CORE_DB_PORT` | `5433` |
| API | `OPENAI_API_KEY` | `sk-...` |
| Web | `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` |
| Web | `NEXT_PUBLIC_API_URL` | `http://localhost:8000` |

## 6. Push Database Schema

```bash
pnpm db:push
```

Optionally seed data:

```bash
pnpm db:seed
```

## 7. Start Development Services

Run all apps via Turborepo:

```bash
pnpm dev
```

Or start individual apps:

```bash
pnpm exec turbo dev --filter=api
pnpm exec turbo dev --filter=web
```

## 8. Verify

| Endpoint | URL |
|----------|-----|
| Web UI | http://localhost:3000 |
| API | http://localhost:8000 |
| API docs (Scalar/Swagger) | http://localhost:8000/docs |
| Kafka UI | Check `docker-compose.yml` for port |

## Common Issues

!!! warning "Port conflicts"
    PostgreSQL uses `5433` (not the default `5432`) to avoid conflicts with a local Postgres install.

!!! warning "Vault sealed"
    If the API fails on startup with vault errors, ensure Vault is unsealed and tokens are set in `.env`.

## Next Steps

- [Architecture overview](../architecture/overview.md)
- [API application](../apps/api.md)
- [Web application](../apps/web.md)
