const test = require('node:test');
const assert = require('node:assert');
const { getAllArticles, getArticleBySlug, searchArticles } = require('../lib/articles');
const { getPods } = require('../lib/pods');

const articles = getAllArticles();
const pods = getPods();

test('contains 10 seed MDX articles', () => {
  assert.strictEqual(articles.length, 10);
});

test('contains required pods/categories', () => {
  const names = pods.map((p) => p.name);
  const required = [
    'Mail Flow',
    'Connectivity',
    'Mailboxes',
    'Hybrid',
    'Migration',
    'Calendar',
    'Copilot and AI',
    'Search and Findings',
    'Workarounds and Best Practices'
  ];
  required.forEach((name) => assert.ok(names.includes(name)));
});

test('all pods have AI keyword packs', () => {
  pods.forEach((pod) => {
    assert.ok(Array.isArray(pod.keywords));
    assert.ok(pod.keywords.length >= 7);
  });
});

test('all articles expose required metadata fields', () => {
  for (const article of articles) {
    assert.ok(article.title.length > 0);
    assert.ok(article.slug.startsWith('fix-'));
    assert.ok(article.datePublished);
    assert.ok(article.dateModified);
    assert.ok(Array.isArray(article.tags));
    assert.ok(article.content.includes('## Facts'));
    assert.ok(Array.isArray(article.pods));
  }
});

test('article lookup by slug works', () => {
  const article = getArticleBySlug('fix-smtp-auth-535-5-7-139');
  assert.ok(article);
  assert.match(article.title, /SMTP AUTH/);
});

test('search ranks relevant pod items', () => {
  const results = searchArticles('migration');
  assert.ok(results.length > 0);
  assert.strictEqual(results[0].slug, 'fix-mrs-stalled-target-processor');
});
