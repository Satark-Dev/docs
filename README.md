# Satark AI Documentation

Public product documentation for Satark AI, built with [MkDocs Material](https://squidfunk.github.io/mkdocs-material/). This site covers product overview, features, integrations, and user guides only.

**Live site:** https://satark-dev.github.io/docs/

## Local Development

```bash
# Create virtual environment (recommended)
python3 -m venv .venv
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Serve locally with live reload
mkdocs serve
```

Open http://127.0.0.1:8000 to preview.

## Build

```bash
mkdocs build
```

Output is written to `site/`.

## Deployment

Documentation deploys automatically to GitHub Pages on every push to `main` via `.github/workflows/deploy.yml`.

### First-time GitHub Pages setup

1. Push this repository to `https://github.com/Satark-Dev/docs`
2. Go to **Settings → Pages**
3. Under **Build and deployment**, set **Source** to **GitHub Actions**
4. Push to `main` — the workflow builds and publishes the site

## Project Structure

```
.
├── docs/                  # Markdown documentation source
├── mkdocs.yml             # MkDocs configuration
├── requirements.txt       # Python dependencies
└── .github/workflows/     # CI/CD for GitHub Pages
```

## Contributing

Add or edit Markdown files under `docs/` and update `mkdocs.yml` navigation as needed. Run `mkdocs build --strict` locally before pushing.
