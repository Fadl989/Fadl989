import { NextResponse } from 'next/server';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { getArticleBySlug } = require('../../../../lib/articles');

export async function GET(request, { params }) {
  const article = getArticleBySlug(params.slug);
  if (!article) {
    return NextResponse.json({ error: 'Article not found' }, { status: 404 });
  }

  return NextResponse.json({
    id: article.id,
    title: article.title,
    slug: article.slug,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    keywords: article.keywords,
    tags: article.tags,
    pods: article.pods,
    content: article.content
  });
}
