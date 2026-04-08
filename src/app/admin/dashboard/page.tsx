'use client';

import { useState, useEffect, useCallback } from 'react';
import { Post } from '@/types';
import MarkdownDropzone from '@/components/admin/MarkdownDropzone';

export default function AdminDashboard() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = useCallback(async () => {
    try {
      const res = await fetch('/api/posts');
      if (res.ok) {
        const data = await res.json();
        setPosts(data);
      }
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this post?')) return;

    try {
      const res = await fetch(`/api/posts/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setPosts(posts.filter(p => p.id !== id));
      }
    } catch {
      // silently fail
    }
  }

  async function handleTogglePublish(post: Post) {
    try {
      const res = await fetch(`/api/posts/${post.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ published: !post.published }),
      });
      if (res.ok) {
        const updated = await res.json();
        setPosts(posts.map(p => p.id === updated.id ? updated : p));
      }
    } catch {
      // silently fail
    }
  }

  function formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-[800px] px-6">
        <h1 className="font-serif text-2xl text-on-background mb-12">
          Dashboard
        </h1>

        <div className="mb-16">
          <h2 className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-secondary mb-6">
            Upload New Post
          </h2>
          <MarkdownDropzone onPostCreated={fetchPosts} />
        </div>

        <div>
          <h2 className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-secondary mb-6">
            All Posts
          </h2>

          {loading ? (
            <p className="font-serif text-base text-secondary">Loading...</p>
          ) : posts.length === 0 ? (
            <p className="font-serif text-base text-secondary">No posts yet.</p>
          ) : (
            <div className="space-y-6">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="py-6 bg-surface-container-low px-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-sans text-xs uppercase tracking-[0.05em] font-semibold text-secondary">
                          {formatDate(post.date)}
                        </span>
                        <span className="font-sans text-xs uppercase tracking-[0.05em] font-semibold text-secondary">
                          {post.category}
                        </span>
                        <span className={`font-sans text-xs uppercase tracking-[0.05em] font-semibold ${post.published ? 'text-tertiary' : 'text-primary'}`}>
                          {post.published ? 'Published' : 'Draft'}
                        </span>
                      </div>
                      <h3 className="font-serif text-lg text-on-background truncate">
                        {post.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <button
                        onClick={() => handleTogglePublish(post)}
                        className="font-sans text-xs uppercase tracking-[0.05em] font-semibold text-tertiary transition-opacity duration-300 hover:opacity-60"
                      >
                        {post.published ? 'Unpublish' : 'Publish'}
                      </button>
                      <button
                        onClick={() => handleDelete(post.id)}
                        className="font-sans text-xs uppercase tracking-[0.05em] font-semibold text-primary transition-opacity duration-300 hover:opacity-60"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
