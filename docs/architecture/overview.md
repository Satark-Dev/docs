# Architecture Overview

Satark AI follows a **monorepo microservices** architecture. A Next.js frontend talks to a NestJS API; asynchronous work flows through Kafka to workers, ACE, and scheduled cron jobs.

## High-Level Flow

```mermaid
flowchart LR
  user[User] --> web[Web Frontend]
  web --> api[REST API]
  api --> pg[(PostgreSQL)]
  api --> vault[(Vault)]
  api --> kafka{{Kafka}}
  kafka --> ace[ACE]
  kafka --> workers[Queue Workers]
  kafka --> cron[Cron Server]
  ace --> s3[(S3)]
  ace --> pg
  workers --> neo4j[(Neo4j)]
  workers --> mongo[(MongoDB)]
  prowler[Prowler CLI] --> kafka
```

## Layer Responsibilities

### Presentation — `apps/web`

Next.js 16 application with React 19. Two main UI surfaces:

- **Organization Admin** (`/admin/*`) — findings, compliance, settings
- **Satark Admin** (`/sa/*`) — platform configuration, frameworks, vendors

Uses TanStack Query, Better Auth, `@satark/ui`, and next-intl.

### API — `apps/api`

NestJS REST API on port 8000 (`/v1`). Handles authentication, org management, compliance data, integrations, findings, gap analysis, and AI triggers. Swagger/Scalar docs at `/docs`.

### Async Processing

| Component | Role |
|-----------|------|
| **ACE** | Ingests third-party security tool data via Kafka `ace.ingest` |
| **Queue Workers** | Email, activity logs, AI logs, scoring, knowledge graph ingest |
| **Cron Server** | Scheduled gap analysis, threat sync, CISO dashboard |
| **Prowler** | CLI that runs scans and publishes Kafka events |

### Data Layer

| Store | Purpose |
|-------|---------|
| **PostgreSQL (core-db)** | Platform-wide data — users, orgs, frameworks, vendors |
| **PostgreSQL (org-db)** | Per-tenant data — findings, integrations, policies |
| **Neo4j** | Knowledge graph (CKG) |
| **MongoDB** | Raw encrypted activity and AI logs |
| **Redis** | Caching |
| **S3** | Scan artifacts, file storage |
| **Vault** | Secrets and transit encryption |

### Security

- Credentials never stored in application databases — **HashiCorp Vault**
- PII handled via **DataBunker**
- Activity logs masked in Postgres, encrypted raw copies in MongoDB
- Multi-region Vault instances for data residency

## External Services

Adjacent repositories extend the platform:

- Conversational AI services
- Vanna.ai (natural language to SQL)
- Repomind (repository intelligence)

## Related

- [Monorepo structure](monorepo.md)
- [Data & Messaging](data-and-messaging.md)
- [Applications](../apps/index.md)
