import { NextResponse } from 'next/server';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { searchArticles } = require('../../../lib/articles');

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q') || '';
  const results = searchArticles(q).map((article) => ({
    title: article.title,
    slug: article.slug,
    score: article.score,
    excerpt: article.excerpt,
    tags: article.tags,
    pods: article.pods
  }));

  return NextResponse.json({ query: q, count: results.length, results });
}
