# Developer Guide

Guidance for engineers contributing to or integrating with Satark AI.

## Quick Start

1. [Prerequisites](../getting-started/prerequisites.md)
2. [Local Setup](../getting-started/local-setup.md)
3. [Monorepo structure](../architecture/monorepo.md)

## Development Workflow

### Branch & Commit

- Use feature branches from `main`
- Follow conventional commit style where possible
- Run lint before pushing: `pnpm lint`

### Common Commands

```bash
pnpm install                    # Install all dependencies
pnpm dev                        # Start all dev servers
pnpm build                      # Production build
pnpm exec turbo dev --filter=api  # Single app
pnpm db:push                    # Sync database schema
```

### Code Conventions

**Web hooks** — `apps/web/hooks/`:

- Queries: `use-list-{resource}.ts` with TanStack Query
- Mutations: `use-create-{resource}.ts` with toast + cache invalidation
- Query keys: `["sa", "resource", { params }]` or `["org", ...]`

**API modules** — NestJS feature modules under `apps/api/src/`:

- `sa/` — Satark Admin endpoints
- `org/` — Organization-scoped endpoints

**Validation** — Zod schemas in `apps/web/validations/` and DTOs in API modules.

## Testing

- API: Jest unit and e2e tests in `apps/api`
- Web: Component and integration tests (see monorepo test config)
- Postman collection managed via `apps/postman-manager`

## CI/CD

The monorepo uses GitLab CI with:

- SAST scanning
- Dependency scanning
- Secret detection
- SonarCloud analysis

## API Integration

- Base URL: `/v1`
- Auth: Better Auth session cookies or API tokens
- Interactive docs: `/docs` on running API instance
- Postman collection: `apps/postman-manager`

## Planned Sections

The following developer docs will be expanded:

- Coding standards
- Testing guide
- CI/CD pipeline details
- Contribution guide
- Infrastructure and deployment runbooks

## Related

- [Applications](../apps/index.md)
- [Packages](../packages/index.md)
- [Architecture](../architecture/overview.md)
