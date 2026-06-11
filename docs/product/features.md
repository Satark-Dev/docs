# Features

Detailed breakdown of Satark AI platform features.

## Compliance & Frameworks

- Support for major regulatory and security frameworks
- Common Control Framework (CCF) mapping across frameworks
- Compliance gap analysis with remediation guidance
- Policy-to-control mapping and tracking
- Scheduled gap analysis jobs via cron server

## Findings & Remediation

- Centralized findings dashboard per organization
- Findings sourced from Prowler scans and third-party tools
- Common remediation library (Satark Admin managed)
- Finding severity, status, and assignment workflows
- OCSF-normalized security event data

## Knowledge Graph (CKG)

- Neo4j-based graph of cloud and identity assets
- Ingestion from AWS, GitHub, GitLab, Okta, Cloudflare
- Supply-chain intelligence enrichment
- Triggered via Kafka `ckg.ingest` topic

## Threat Intelligence

- Threat hub for curated threat feeds
- CISA and other feed ingestion via ACE
- Scheduled sync via cron jobs

## Activity Logging & Auditing

- Comprehensive audit trail of user and system actions
- Automatic masking of sensitive fields in stored logs
- Dual storage: PostgreSQL (masked) + MongoDB (encrypted raw)
- Regional log routing per organization

## Integrations & Vendors

Satark Admin configures vendor definitions; organizations connect their own credentials (stored in Vault). See [Integrations](integrations.md).

## AI Workflows

- OpenAI-powered chat with organization context
- Tool calls for policies, compliance status, and search
- AI invocation logging and usage tracking
- Scoring and analysis triggers via Kafka

## CISO Dashboard

- Executive-level security metrics
- Aggregated compliance and risk posture
- Refreshed on schedule via cron server

## SSO & Identity

- Better Auth with email OTP and Google OAuth
- Enterprise SSO via BoxyHQ Jackson (SAML/OIDC)
- Role-based permissions across org and platform scopes

## Scoring

- Automated scoring triggers on findings and AI analysis
- Queue-based processing for score recalculation
