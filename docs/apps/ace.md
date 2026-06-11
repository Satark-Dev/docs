# ACE — Automated Compliance Engine

**ACE** (`apps/ace`) is a NestJS Kafka consumer that ingests security data from third-party tools and normalizes it for the Satark AI platform.

## Responsibilities

- Consume `ace.ingest` and provider-specific process topics
- Read scan artifacts from S3
- Convert raw data to **OCSF** format via `@satark/ocsf`
- Write findings and metadata to org-db
- Support ingestion from Prowler, GitHub, GitLab, Okta, Snyk, Checkmarx, Zscaler, Trend Micro, Qualys, Nessus, threat feeds, and more

## Architecture

```mermaid
flowchart LR
  kafka{{Kafka ace.ingest}} --> ace[ACE Service]
  s3[(S3 Artifacts)] --> ace
  ace --> ocsf[@satark/ocsf]
  ocsf --> orgDb[(Org DB)]
```

## Supported Providers

Converters live in `@satark/ocsf` for each integration vendor. ACE orchestrates the pipeline; OCSF ensures a consistent finding schema regardless of source tool.

## Local Development

ACE requires Kafka, PostgreSQL, and S3 (or LocalStack) to be running:

```bash
docker compose up -d kafka postgres
pnpm exec turbo dev --filter=ace
```

## Related

- [Prowler application](prowler.md)
- [Integrations catalog](../product/integrations.md)
- [Data & Messaging](../architecture/data-and-messaging.md)
