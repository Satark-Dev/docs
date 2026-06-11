# API Application

The **API** (`apps/api`) is the main NestJS backend for Satark AI.

## Responsibilities

- Authentication (Better Auth, Google OAuth, SSO)
- Satark Admin routes (`/v1/sa/*`) — frameworks, vendors, risks, policies
- Organization routes (`/v1/org/*`) — findings, integrations, gap analysis
- Activity log emission
- AI workflow triggers
- File storage presigning
- Swagger/Scalar API documentation

## Tech Stack

- NestJS 11
- Drizzle ORM via `@satark/core-db-nest` and `@satark/org-db-nest`
- Kafka producers via `@satark/kafka-helper`
- Vault, DataBunker, Storage, Logs Nest modules

## Local Development

```bash
cd satark-ai
cp apps/api/.env.example apps/api/.env
# Edit .env with database, OAuth, and OpenAI credentials
pnpm exec turbo dev --filter=api
```

API runs at **http://localhost:8000**.

## API Versioning

All routes are prefixed with `/v1`.

## Key Environment Variables

| Variable | Description |
|----------|-------------|
| `APP_URL` | Frontend URL for CORS and OAuth redirects |
| `CORE_DB_*` | Core PostgreSQL connection |
| `OPENAI_API_KEY` | AI features |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth |

## Database Workflow

```bash
# From monorepo root
pnpm db:push    # Push schema changes
pnpm db:seed    # Seed reference data
```

## API Documentation

Interactive docs available at `/docs` when the server is running (Scalar/Swagger).

## Related

- [Web application](web.md)
- [Architecture — Data & Messaging](../architecture/data-and-messaging.md)
- [Packages — Database](../packages/index.md)
