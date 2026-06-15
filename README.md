# Satark AI Docs

Public product documentation for Satark AI — built with [MkDocs Material](https://squidfunk.github.io/mkdocs-material/).

**Live site:** https://satark-dev.github.io/docs/

## Local preview

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
mkdocs serve
```

Open http://127.0.0.1:8000

## Structure

Documentation is organized by product module — inspired by modern SaaS doc sites like [Sprinto Docs](https://docs.sprinto.com/):

- **Getting Started** — Why Satark AI, setup, FAQs
- **Dashboard** — Command Center, CISO, CloudSec
- **Findings** — Triage, remediations
- **AI Assistant** — Mr./Ms. Satark
- **Compliance** — Frameworks, defensibility, gap analysis
- **Integrations** — Vendor catalog, trust & data
- **Insights** — Tool sprawl, fingerprints
- **Settings** — Org configuration
- **Glossary** — Key terms

## Theme

Uses the same color tokens as the Satark AI web app (`@satark/ui` globals.css) — teal primary, light mint background, grouped sidebar.

Header includes a **Satark AI Dashboard** button linking to the live app.

## Deployment

Pushes to `main` deploy automatically via `.github/workflows/deploy.yml` (GitHub Pages).
