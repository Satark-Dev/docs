# Data & Messaging

## Database Architecture

Satark AI uses a **two-tier PostgreSQL model**:

### Core Database (`@satark/core-db`)

Platform-wide tables shared across all tenants:

- Users and authentication
- Organizations and partnerships
- Compliance frameworks, CCF, checks, policies (Satark Admin managed)
- Vendors and integration definitions
- Activity log metadata

### Organization Database (`@satark/org-db`)

**One database per organization** for tenant isolation:

- Findings and remediations
- Org-specific integrations and credentials references
- Framework enrollments and gap analysis results
- Policies, risks, messages, tool scan results

Row-level security and NestJS org-db resolution ensure requests only access the correct tenant.

### Other Data Stores

| Store | Data |
|-------|------|
| **Neo4j** | Cloud asset knowledge graph |
| **MongoDB** | Encrypted raw activity and AI invocation logs |
| **Redis** | Session cache, rate limiting |
| **S3** | Prowler OCSF JSON, exports, uploads |

## Kafka Topics (Key Examples)

| Topic pattern | Producer | Consumer | Purpose |
|---------------|----------|----------|---------|
| `ace.ingest` | API, tools | ACE | Third-party security data ingestion |
| `ace.prowler.*.process` | Prowler CLI | ACE | Prowler scan result processing |
| `ckg.ingest` | Cron, API | Queue Workers | Knowledge graph updates |
| `queue.activity.logs` | API | Queue Workers | Async activity log writes |
| `queue.trigger.scoring` | API, cron | Queue Workers | Score recalculation |
| AI invocation topics | API, AI utility | Queue Workers | AI usage and failure logging |

## ACE Ingestion Pipeline

1. Integration triggers scan or webhook delivers data
2. Raw payload lands in S3 (for large scans) or Kafka message
3. ACE consumer normalizes to **OCSF** via `@satark/ocsf`
4. Findings and metadata written to org-db
5. Downstream scoring and dashboard jobs may fire

## Prowler Scan Pipeline

1. Admin requests scan via API
2. Job published to Kafka
3. `apps/prowler` runs Prowler in Docker against target provider
4. OCSF JSON uploaded to S3
5. `ace.prowler.{provider}.process` event triggers ACE parsing
6. Findings appear in org dashboard

## Activity Log Flow

1. API middleware captures user action
2. Sensitive fields masked for PostgreSQL storage
3. Raw payload encrypted via Vault transit → MongoDB
4. Regional routing based on org configuration

## Related

- [ACE application](../apps/ace.md)
- [Queue Workers](../apps/queue-workers.md)
- [Prowler application](../apps/prowler.md)
