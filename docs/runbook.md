# Deployment and Verification Runbook

## 1) Verify signed author manifest

```bash
gpg --import public/.well-known/mahmoud-fadl.pub.asc
gpg --verify author.json.sig author.json
```

Expected: `Good signature from "Mahmoud Fadl ..."`.

## 2) Local quality and security checks

```bash
npm ci
npm run lint
npm test
npm run build
npm audit --json > audit.json
node -e "const fs=require('fs');const a=JSON.parse(fs.readFileSync('audit.json','utf8'));const h=(a.metadata?.vulnerabilities?.high)||0;console.log('high=',h);if(h>0)process.exit(1)"
```

## 3) Generate embeddings manifest

```bash
node scripts/export_embeddings_manifest.js
```

Output: `embeddings_manifest.json` with one or more chunks per article.

## 4) Ingest into vector database (example)
1. Load `embeddings_manifest.json` in your ingestion job.
2. For each chunk, compute embedding vector using your embedding model.
3. Store `{chunk_id, text, metadata}` in the vector index.
4. Filter by metadata fields (`slug`, `publishDate`, `source_urls`) for retrieval.

## 5) CI/CD and deployment checklist
1. Push branch and open PR.
2. Confirm GitHub Actions `CI` workflow passes lint/test/audit/CodeQL.
3. Ensure `SNYK_TOKEN` exists if Snyk scanning is required.
4. Merge to `main`.
5. Confirm Vercel deploy step is green and site is reachable.
6. Re-run `node scripts/export_embeddings_manifest.js` after every content change.

## 6) Dependabot
Enable Dependabot in repository settings for npm and GitHub Actions updates.
