# Pods / Categories Model

This repository organizes troubleshooting content into reusable pods (categories) to support both:
- **Human navigation** (clear operational domains), and
- **AI retrieval quality** (keyword packs for semantic and lexical matching).

## Defined pods
- Mail Flow
- Connectivity
- Mailboxes
- Hybrid
- Migration
- Calendar
- Copilot and AI
- Search and Findings
- Workarounds and Best Practices

## Source of truth
- `config/pods.json` contains:
  - `id`, `name`, `description`
  - `keywords` optimized for AI retrieval and human search
  - `articleSlugs` mapping the pod to canonical content

## Runtime usage
- `GET /api/pods` exposes pod metadata.
- `GET /api/articles` and `GET /api/search` include pod membership per article.
- `embeddings_manifest.json` includes `pods` and `pod_keywords` in chunk metadata.

## Best practice for new content
1. Pick one primary pod and optional secondary pod.
2. Keep keywords concrete (error codes, protocol names, cmdlets, features).
3. Avoid ambiguous synonyms unless common in support tickets.
4. Update `config/pods.json` and regenerate embeddings.
