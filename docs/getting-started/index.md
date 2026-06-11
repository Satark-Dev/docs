# Getting Started

This section covers how to set up Satark AI for local development. For end-user onboarding (sign-in, roles, first tasks), see [User Guides](../user-guides/index.md).

## Overview

Satark AI is a **pnpm + Turborepo monorepo**. The typical local stack includes:

| Service | Default port | Description |
|---------|--------------|-------------|
| Web | 3000 | Next.js frontend |
| API | 8000 | NestJS REST API |
| PostgreSQL | 5433 | Core and org databases |
| Kafka | 9092 | Event streaming |
| Neo4j | 7474 | Knowledge graph |
| Vault | 8200+ | Secrets management |

## Setup Path

1. [Prerequisites](prerequisites.md) — Node.js, pnpm, Docker, and tooling
2. [Local Setup](local-setup.md) — Clone, install, infrastructure, and run services

## After Setup

- Explore the [Architecture overview](../architecture/overview.md)
- Read the [Applications reference](../apps/index.md)
- Follow the [Developer guide](../developer/index.md) for contribution workflow
