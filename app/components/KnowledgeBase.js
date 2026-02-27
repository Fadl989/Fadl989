'use client';

import { useEffect, useMemo, useState } from 'react';

export default function KnowledgeBase() {
  const [articles, setArticles] = useState([]);
  const [pods, setPods] = useState([]);
  const [query, setQuery] = useState('');
  const [activePod, setActivePod] = useState('all');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    Promise.all([fetch('/api/articles').then((r) => r.json()), fetch('/api/pods').then((r) => r.json())])
      .then(([articlesData, podsData]) => {
        if (!mounted) return;
        setArticles(articlesData.articles || []);
        setResults(articlesData.articles || []);
        setPods(podsData.pods || []);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setResults(articles);
      return;
    }

    let active = true;
    fetch(`/api/search?q=${encodeURIComponent(query)}`)
      .then((res) => res.json())
      .then((data) => {
        if (active) setResults(data.results || []);
      });

    return () => {
      active = false;
    };
  }, [query, articles]);

  const filtered = useMemo(() => {
    if (activePod === 'all') return results;
    return results.filter((article) => (article.pods || []).some((pod) => pod.id === activePod));
  }, [results, activePod]);

  return (
    <section>
      <h2>Knowledge Base</h2>
      <p>Browse by pod/category and search by issue text, errors, and AI-oriented keywords.</p>

      <label htmlFor="kb-search"><strong>Search</strong></label>
      <input
        id="kb-search"
        type="text"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Try: smtp auth, freebusy, migration, workaround"
        style={{ width: '100%', margin: '0.5rem 0 1rem', padding: '0.6rem' }}
      />

      <div style={{ marginBottom: '1rem' }}>
        <strong>Pods / Categories:</strong>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
          <button onClick={() => setActivePod('all')} type="button">All</button>
          {pods.map((pod) => (
            <button key={pod.id} onClick={() => setActivePod(pod.id)} type="button">
              {pod.name}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <p>Loading articles…</p>
      ) : (
        <ul>
          {filtered.map((article) => (
            <li key={article.slug} style={{ marginBottom: '1rem' }}>
              <strong>{article.title}</strong>
              <div>Slug: {article.slug}</div>
              {article.excerpt ? <div>{article.excerpt}…</div> : null}
              <div>Tags: {(article.tags || []).join(', ')}</div>
              <div>
                Pods: {(article.pods || []).map((pod) => pod.name).join(', ') || 'Uncategorized'}
              </div>
            </li>
          ))}
        </ul>
      )}

      <h3>Pod AI keyword packs</h3>
      <ul>
        {pods.map((pod) => (
          <li key={`kw-${pod.id}`}>
            <strong>{pod.name}:</strong> {pod.keywords.join(', ')}
          </li>
        ))}
      </ul>
    </section>
  );
}
