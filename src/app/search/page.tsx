'use client';

import { useState, useMemo } from 'react';
import { posts } from '@/lib/dummy-data';
import PostCard from '@/components/blog/PostCard';

export default function SearchPage() {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return posts
      .filter(p => p.published)
      .filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
  }, [query]);

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-[800px] px-6">
        <h1 className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-secondary mb-12">
          Search
        </h1>

        <div className="mb-12">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search writing..."
            className="w-full font-serif text-xl bg-transparent text-on-background placeholder:text-secondary/40 pb-3 focus:outline-none transition-colors duration-300"
            style={{ borderBottom: '1px solid var(--color-outline-variant)' }}
            autoFocus
            aria-label="Search writing"
          />
        </div>

        {query.trim() && (
          <div>
            {results.length === 0 ? (
              <p className="font-serif text-base text-secondary">
                No results found for &ldquo;{query}&rdquo;
              </p>
            ) : (
              <div className="space-y-4">
                {results.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
