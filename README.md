# exchange-ai-kb

AI-first, secure, GitHub-integrated **full-stack** Exchange Online troubleshooting knowledge base built with Next.js and MDX.

## Architecture (Front + Back + API)

- **Frontend**: Next.js app router UI in `app/` with client-side search component.
- **Backend content layer**: local parser/search service in `lib/articles.js`.
- **API endpoints**:
  - `GET /api/articles` list all articles
  - `GET /api/articles/:slug` fetch one article
  - `GET /api/search?q=...` relevance-ranked search
- **Vector export**: `scripts/export_embeddings_manifest.js` builds `embeddings_manifest.json`.

## Quick start

```bash
npm ci
npm run lint
npm test
npm run build
npm run export-embeddings
```

## Contents
- 10 seed Exchange Online troubleshooting articles in `content/articles/`
- Signed author manifest (`author.json` + `author.json.sig`)
- Public key at `public/.well-known/mahmoud-fadl.pub.asc`
- Agent/vector readiness files: `public/.well-known/agent-index.json` and `embeddings_manifest.json`
- CI workflow: lint, test, audit, CodeQL, optional Snyk, embeddings export, and Vercel deployment

## Required GitHub secrets
- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`
- `SNYK_TOKEN` (optional)


## Pods / Categories
- Taxonomy and AI keyword packs live in `config/pods.json`.
- Detailed guidance: `docs/pods.md`.
- API: `GET /api/pods`.
