# Queue Workers

**Queue Workers** (`apps/queue-workers`) are plain Node.js Kafka consumers — no NestJS framework. They handle asynchronous side effects that should not block API requests.

## Worker Types

| Worker | Kafka topic | Purpose |
|--------|-------------|---------|
| Activity logs | `queue.activity.logs` | Write masked PG + encrypted MongoDB logs |
| Email | email topics | Send transactional email via SES |
| AI invocation logs | AI topics | Track AI usage, failures, tool calls |
| Scoring | `queue.trigger.scoring` | Recalculate org scores |
| Knowledge graph | `ckg.ingest` | Ingest assets into Neo4j |

## Knowledge Graph Worker

The CKG worker uses `@satark/knowledge-graph` (TypeScript port of Cartography) to build a graph of:

- AWS resources
- GitHub / GitLab repositories and users
- Okta identities
- Cloudflare assets
- Supply-chain intelligence

## Architecture

```mermaid
flowchart LR
  api[API] --> kafka{{Kafka}}
  cron[Cron Server] --> kafka
  kafka --> workers[Queue Workers]
  workers --> pg[(PostgreSQL)]
  workers --> mongo[(MongoDB)]
  workers --> neo4j[(Neo4j)]
```

## Local Development

```bash
docker compose up -d kafka neo4j mongo postgres
pnpm exec turbo dev --filter=queue-workers
```

## Related

- [Data & Messaging](../architecture/data-and-messaging.md)
- [@satark/knowledge-graph](../packages/index.md)
