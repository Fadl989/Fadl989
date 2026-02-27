const fs = require('fs');
const path = require('path');
const { getAllArticles } = require('../lib/articles');

const OUTPUT_FILE = path.join(process.cwd(), 'embeddings_manifest.json');
const MAX_WORDS = 320;

function chunkText(text, maxWords) {
  const words = text.replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  const chunks = [];
  for (let i = 0; i < words.length; i += maxWords) {
    chunks.push(words.slice(i, i + maxWords).join(' '));
  }
  return chunks;
}

function normalizeUrl(url) {
  return url.replace(/[.,;:]+$/g, '').trim();
}

function extractSources(content) {
  const urls = content.match(/https:\/\/[^\s)\]]+/g) || [];
  return [...new Set(urls.map(normalizeUrl))]
    .filter((u) => !u.includes('schema.org'))
    .slice(0, 8);
}

const manifest = [];
const articles = getAllArticles();

for (const article of articles) {
  const canonicalArticleID = `${article.slug}-${article.datePublished}`;
  const source_urls = extractSources(article.content);
  const chunks = chunkText(article.plainText, MAX_WORDS);

  chunks.forEach((chunk, index) => {
    manifest.push({
      chunk_id: `${article.slug}-${String(index + 1).padStart(3, '0')}`,
      title: article.title,
      slug: article.slug,
      text: chunk,
      metadata: {
        source_urls,
        publishDate: article.datePublished,
        chunkIndex: index,
        canonicalArticleID,
        pods: article.pods.map((pod) => pod.id),
        pod_keywords: [...new Set(article.pods.flatMap((pod) => pod.keywords))]
      }
    });
  });
}

fs.writeFileSync(OUTPUT_FILE, JSON.stringify(manifest, null, 2));
console.log(`Generated ${manifest.length} chunks across ${articles.length} articles.`);
