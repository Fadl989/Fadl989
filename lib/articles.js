const fs = require('fs');
const path = require('path');

const ARTICLES_DIR = path.join(process.cwd(), 'content', 'articles');
const { getPodsBySlug } = require('./pods');

function parseArrayValue(rawValue) {
  const trimmed = rawValue.trim();
  if (!trimmed.startsWith('[') || !trimmed.endsWith(']')) return null;
  const inner = trimmed.slice(1, -1).trim();
  if (!inner) return [];
  return inner
    .split(',')
    .map((x) => x.trim().replace(/^"|"$/g, '').replace(/^'|'$/g, ''))
    .filter(Boolean);
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return { data: {}, content: raw };

  const data = {};
  match[1].split('\n').forEach((line) => {
    const idx = line.indexOf(':');
    if (idx < 0) return;
    const key = line.slice(0, idx).trim();
    const rawValue = line.slice(idx + 1).trim();
    const arrValue = parseArrayValue(rawValue);
    if (arrValue) {
      data[key] = arrValue;
      return;
    }
    data[key] = rawValue.replace(/^"|"$/g, '').replace(/^'|'$/g, '');
  });

  return { data, content: raw.slice(match[0].length).trim() };
}

function stripMdx(content) {
  return content
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/[#*_`>-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function toArticleRecord(fileName, raw) {
  const { data, content } = parseFrontmatter(raw);
  return {
    id: fileName.replace(/\.mdx$/, ''),
    title: data.title || '',
    slug: data.slug || fileName.replace(/\.mdx$/, ''),
    datePublished: data.datePublished || '',
    dateModified: data.dateModified || '',
    keywords: Array.isArray(data.keywords) ? data.keywords : [],
    tags: Array.isArray(data.tags) ? data.tags : [],
    content,
    plainText: stripMdx(content),
    pods: getPodsBySlug(data.slug || fileName.replace(/\.mdx$/, '')).map((pod) => ({
      id: pod.id,
      name: pod.name,
      keywords: pod.keywords
    }))
  };
}

function getAllArticles() {
  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith('.mdx')).sort();
  return files.map((file) => {
    const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), 'utf8');
    return toArticleRecord(file, raw);
  });
}

function getArticleBySlug(slug) {
  return getAllArticles().find((article) => article.slug === slug) || null;
}

function searchArticles(query) {
  const q = (query || '').trim().toLowerCase();
  if (!q) return [];

  return getAllArticles()
    .map((article) => {
      let score = 0;
      if (article.title.toLowerCase().includes(q)) score += 5;
      if (article.slug.toLowerCase().includes(q)) score += 4;
      if (article.tags.join(' ').toLowerCase().includes(q)) score += 3;
      if (article.keywords.join(' ').toLowerCase().includes(q)) score += 2;
      if (article.plainText.toLowerCase().includes(q)) score += 1;
      if (article.pods.some((pod) => pod.name.toLowerCase().includes(q))) score += 3;
      if (article.pods.some((pod) => pod.keywords.join(' ').toLowerCase().includes(q))) score += 2;
      return {
        ...article,
        score,
        excerpt: article.plainText.slice(0, 240)
      };
    })
    .filter((a) => a.score > 0)
    .sort((a, b) => b.score - a.score || b.datePublished.localeCompare(a.datePublished));
}

module.exports = {
  parseFrontmatter,
  stripMdx,
  getAllArticles,
  getArticleBySlug,
  searchArticles
};
