import { NextResponse } from 'next/server';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { getAllArticles } = require('../../../lib/articles');

export async function GET() {
  const articles = getAllArticles().map((article) => ({
    id: article.id,
    title: article.title,
    slug: article.slug,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    keywords: article.keywords,
    tags: article.tags,
    pods: article.pods
  }));

  return NextResponse.json({ count: articles.length, articles });
}
