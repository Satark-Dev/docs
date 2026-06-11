# Satark AI Documentation

**Satark AI** is an autonomous cybersecurity leadership infrastructure platform. It helps organizations manage compliance, risk, security assessments, and AI-guided governance from a single command center.

## What Satark AI Does

- **Compliance management** — ISO 27001, SOC 2, GDPR, HIPAA, PCI DSS, NIST CSF, FedRAMP, and more
- **Security assessment** — Cloud and code scanning via Prowler and third-party tool integrations
- **Risk & policy management** — Risks, controls, policies, and vendor assessments in one place
- **AI-powered leadership** — Role-based AI officers for policy, risk, compliance, and security guidance
- **Audit & activity logging** — Compliance-ready audit trails with encryption and data masking

## Documentation Audiences

| Audience | Start here |
|----------|------------|
| **Product users** | [User Guides](user-guides/index.md) |
| **Developers** | [Getting Started](getting-started/index.md) → [Developer Guide](developer/index.md) |
| **Architects & operators** | [Architecture](architecture/overview.md) |

## Quick Links

- [Product overview](product/index.md)
- [Local development setup](getting-started/local-setup.md)
- [Monorepo structure](architecture/monorepo.md)
- [Applications reference](apps/index.md)
- [Shared packages](packages/index.md)

## Platform at a Glance

```mermaid
flowchart TB
  subgraph frontend [Frontend]
    web[Web — Next.js]
  end
  subgraph api_layer [API Layer]
    api[API — NestJS]
    aiUtil[AI Utility]
  end
  subgraph async [Async Processing]
    cron[Cron Server]
    workers[Queue Workers]
    ace[ACE]
    prowler[Prowler CLI]
  end
  subgraph data [Data Stores]
    pg[(PostgreSQL)]
    neo4j[(Neo4j)]
    mongo[(MongoDB)]
    s3[(AWS S3)]
    vault[(HashiCorp Vault)]
  end
  kafka{{Kafka}}
  web --> api
  api --> kafka
  cron --> kafka
  kafka --> workers
  kafka --> ace
  prowler --> kafka
  ace --> s3
  ace --> pg
  workers --> neo4j
  workers --> pg
  api --> vault
  api --> pg
```

---

!!! note "Work in progress"
    This documentation site is under active development. Detailed guides will be expanded over time. The main application source lives in the [Satark AI monorepo](https://github.com/Satark-Dev).
