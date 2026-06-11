# Web Application

The **Web** app (`apps/web`) is the primary Next.js frontend for Satark AI.

## Responsibilities

- Organization admin dashboard and workflows (`/admin/*`)
- Satark Admin platform management (`/sa/*`)
- Authentication UI (Better Auth)
- Compliance, findings, risk, and settings interfaces
- AI chat interface (when enabled)
- Internationalization (next-intl)

## Tech Stack

- Next.js 16 with App Router
- React 19
- TanStack Query for server state
- React Hook Form + Zod for forms
- `@satark/ui` component library (shadcn/Radix)
- Tailwind CSS 4
- Sentry and New Relic for monitoring

## Local Development

```bash
cd satark-ai
# Ensure API is running first
touch apps/web/.env.local
pnpm exec turbo dev --filter=web
```

Web runs at **http://localhost:3000**.

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_APP_URL` | Public web URL (OAuth redirects) |
| `NEXT_PUBLIC_API_URL` | Backend API base URL |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile key |

## Project Structure

```
apps/web/
├── app/              # Next.js App Router pages
├── components/       # React components
├── hooks/            # TanStack Query hooks (use-list-*, use-create-*)
├── validations/      # Zod schemas
├── lib/              # API client, utilities
└── messages/         # i18n translations
```

## Hook Conventions

- Queries: `hooks/{scope}/use-list-{resource}.ts`
- Mutations: `hooks/{scope}/use-create-{resource}.ts`
- Query keys: `["sa", "items", { params }]` or `["org", ...]`

## Related

- [API application](api.md)
- [User Guides](../user-guides/index.md)
