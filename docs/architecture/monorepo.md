# Monorepo Structure

Satark AI uses **pnpm workspaces** and **Turborepo** for build orchestration.

## Top-Level Layout

```
satark-ai/
├── apps/           # Deployable applications
├── packages/       # Shared libraries
├── vault/          # Vault configuration and setup scripts
├── databunker/     # DataBunker configuration
├── docker-compose.yml
├── turbo.json
└── pnpm-workspace.yaml
```

## Applications (`apps/`)

| App | Stack | Purpose |
|-----|-------|---------|
| `api` | NestJS | Main REST API |
| `web` | Next.js | Primary UI |
| `ace` | NestJS | Automated Compliance Engine (Kafka consumer) |
| `ai-utility` | NestJS | AI prompts, findings utilities |
| `cron-server` | NestJS | Scheduled jobs |
| `queue-workers` | Node.js | Kafka worker processes |
| `prowler` | Node.js + Docker | Prowler scan CLI |
| `mock-server` | Express | Dev mocks for integrations |
| `db-seeder` | CLI | Database seeding from CSV |
| `postman-manager` | CLI | Postman collection sync |
| `docs` | Next.js + Nextra | Internal docs portal (legacy) |

## Packages (`packages/`)

| Package | Purpose |
|---------|---------|
| `@satark/core-db` | Core PostgreSQL schema (Drizzle) |
| `@satark/org-db` | Per-org PostgreSQL schema |
| `@satark/core-db-nest` / `@satark/org-db-nest` | NestJS DB modules |
| `@satark/types` | Shared TypeScript types |
| `@satark/utils` | Vault, OAuth, dashboard utilities |
| `@satark/ai` | OpenAI client and AI logging |
| `@satark/kafka-helper` | Kafka producers/consumers |
| `@satark/knowledge-graph` | Neo4j graph ingestion (Cartography port) |
| `@satark/ocsf` | OCSF schema and provider converters |
| `@satark/satark-vault` | HashiCorp Vault client |
| `@satark/databunker` | DataBunker PII client |
| `@satark/storage` | AWS S3 helpers |
| `@satark/logs` | Activity and AI log providers |
| `@satark/ui` | Shared React component library |
| `@satark/eslint-config` / `@satark/typescript-config` | Tooling |

## Turborepo Tasks

```bash
pnpm build          # Build all apps and packages
pnpm dev            # Start dev servers (high concurrency)
pnpm lint           # Lint across workspace
pnpm db:push        # Push Drizzle schemas
pnpm db:seed        # Seed databases
```

Filter to a single app:

```bash
pnpm exec turbo dev --filter=api
pnpm exec turbo build --filter=web
```

## Dependency Flow

```mermaid
flowchart BT
  web --> ui[@satark/ui]
  web --> types[@satark/types]
  api --> coreDbNest[@satark/core-db-nest]
  api --> orgDbNest[@satark/org-db-nest]
  api --> vaultNest[@satark/satark-vault-nest]
  api --> logsNest[@satark/logs-nest]
  ace --> ocsf[@satark/ocsf]
  ace --> kafkaHelper[@satark/kafka-helper]
  workers --> knowledgeGraph[@satark/knowledge-graph]
```

## Related

- [Packages reference](../packages/index.md)
- [Applications reference](../apps/index.md)
