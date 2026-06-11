# Applications

Satark AI monorepo contains multiple deployable applications. Each serves a distinct role in the platform.

## Core Platform

| App | Description | Docs |
|-----|-------------|------|
| **api** | NestJS REST API — auth, compliance, integrations, findings | [API](api.md) |
| **web** | Next.js frontend — org admin and Satark admin UIs | [Web](web.md) |

## Async & Integration

| App | Description | Docs |
|-----|-------------|------|
| **ace** | Automated Compliance Engine — Kafka ingestion and OCSF normalization | [ACE](ace.md) |
| **queue-workers** | Kafka workers — logs, email, scoring, knowledge graph | [Queue Workers](queue-workers.md) |
| **cron-server** | Scheduled jobs — gap analysis, threat sync, CISO dashboard | — |
| **prowler** | Prowler scan CLI wrapper with S3 upload and Kafka events | [Prowler](prowler.md) |

## Supporting Services

| App | Description |
|-----|-------------|
| **ai-utility** | AI prompts, org-tool findings, repo indexing helpers |
| **mock-server** | Express mocks for Checkmarx, Snyk, Zscaler, etc. (dev) |
| **db-seeder** | CLI to seed core-db and org-db from CSV |
| **postman-manager** | Sync Postman collections with the API |
| **docs** | Legacy Nextra docs portal inside the monorepo |

## Port Reference (Local Dev)

| App | Typical port |
|-----|--------------|
| web | 3000 |
| api | 8000 |
| ai-utility | varies |
| mock-server | varies |
| docs (Nextra) | 3003 |

!!! note
    Exact ports depend on `.env` configuration. Check each app's README in the monorepo.

## Deployment

Each app has a `Dockerfile` for containerized deployment. Infrastructure services run via `docker-compose.yml` at the monorepo root.
