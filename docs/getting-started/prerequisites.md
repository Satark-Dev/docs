# Prerequisites

Before running Satark AI locally, install the following.

## Required

| Tool | Version | Notes |
|------|---------|-------|
| **Node.js** | ≥ 24 | Required by the monorepo |
| **pnpm** | 9.12.3 | Package manager (`corepack enable` recommended) |
| **Docker & Docker Compose** | Latest stable | Runs PostgreSQL, Kafka, Neo4j, Vault, Redis, MongoDB, etc. |
| **Git** | Latest | Clone the monorepo |

## Recommended

| Tool | Purpose |
|------|---------|
| **Python 3** | Optional — for MkDocs and other tooling |
| **AWS CLI** | S3 uploads, cloud integrations in dev |
| **Postman** | API testing (collection managed via `postman-manager` app) |

## External Services (for full functionality)

Some features require credentials configured in environment files:

- **Google OAuth** — Authentication
- **OpenAI API key** — AI chat and workflows
- **Cloudflare Turnstile** — Web bot protection
- **AWS** — S3 storage, SES email (production-like dev)

## System Resources

Local development with full `docker-compose` typically needs:

- **8 GB+ RAM** (Neo4j, Kafka, and multiple Postgres instances are memory-heavy)
- **20 GB+ free disk** for Docker volumes and node_modules

## Next Step

Continue to [Local Setup](local-setup.md).
