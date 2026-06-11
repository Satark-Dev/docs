# Prowler Application

**Prowler** (`apps/prowler`) is a CLI wrapper around the [Prowler](https://github.com/prowler-cloud/prowler) cloud security scanner. It runs scans in Docker, uploads OCSF JSON to S3, and publishes Kafka events for ACE to process.

## Supported Providers

- AWS
- Azure
- GitHub
- Kubernetes
- MongoDB Atlas

## Workflow

1. API publishes scan job to Kafka
2. Prowler CLI pulls credentials from Vault
3. Docker container runs Prowler against the target
4. Results converted to OCSF JSON
5. Artifact uploaded to S3
6. `ace.prowler.{provider}.process` event published
7. ACE ingests findings into org-db

## Usage

```bash
# From monorepo — see apps/prowler/README.md for full CLI reference
pnpm exec turbo dev --filter=prowler
```

## Docker

The app includes Docker configuration to run Prowler in an isolated container with the required cloud provider credentials mounted securely.

## Related

- [ACE application](ace.md)
- [Integrations — Prowler](../product/integrations.md)
