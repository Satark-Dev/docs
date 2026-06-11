# Shared Packages

Satark AI shared libraries live in `packages/`. Apps import these via pnpm workspace protocol (`workspace:^`).

## Database

| Package | Description |
|---------|-------------|
| `@satark/core-db` | Core PostgreSQL schema — Drizzle ORM, migrations, seeds |
| `@satark/org-db` | Per-organization PostgreSQL schema |
| `@satark/core-db-nest` | NestJS module for core-db |
| `@satark/org-db-nest` | NestJS module with multi-tenant org resolution |

## Integration & Messaging

| Package | Description |
|---------|-------------|
| `@satark/ocsf` | OCSF schema and per-vendor converters |
| `@satark/kafka-helper` | Kafka producers, consumers, `BaseKafkaWorker` |
| `@satark/knowledge-graph` | Neo4j ingestion (Cartography port) |

## Security & Storage

| Package | Description |
|---------|-------------|
| `@satark/satark-vault` | HashiCorp Vault client (KV2, transit) |
| `@satark/satark-vault-nest` | NestJS Vault module |
| `@satark/databunker` | DataBunker PII vault HTTP client |
| `@satark/databunker-nest` | NestJS DataBunker module |
| `@satark/storage` | AWS S3 and presigned URLs |
| `@satark/storage-nest` | NestJS storage module |

## Platform

| Package | Description |
|---------|-------------|
| `@satark/types` | Shared TypeScript types — DB, Kafka, API, ACE, vault |
| `@satark/utils` | Vault helpers, OAuth refresh, CISO dashboard utils |
| `@satark/ai` | OpenAI client, AI log Kafka emission |
| `@satark/logs` | Activity log providers (PG masked + Mongo encrypted) |
| `@satark/logs-nest` | NestJS logs module |
| `@satark/redis-nest` | NestJS Redis (ioredis) module |

## UI & Tooling

| Package | Description |
|---------|-------------|
| `@satark/ui` | Shared shadcn/Radix React components |
| `@satark/eslint-config` | ESLint presets (base, Next.js, NestJS, React) |
| `@satark/typescript-config` | Shared tsconfig presets |

## Database Commands

From any package or the monorepo root:

```bash
pnpm db:push     # Push Drizzle schema to database
pnpm db:seed     # Run seed scripts
pnpm db:migrate  # Run migrations (where configured)
```

## Related

- [Monorepo structure](../architecture/monorepo.md)
- [Data & Messaging](../architecture/data-and-messaging.md)
