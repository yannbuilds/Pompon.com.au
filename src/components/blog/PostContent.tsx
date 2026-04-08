'use client';

import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Post } from '@/types';

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: '2-digit',
  }).toUpperCase();
}

export default function PostContent({ post }: { post: Post }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setProgress((scrollTop / docHeight) * 100);
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div
        className="reading-progress"
        style={{ width: `${progress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Reading progress"
      />
      <article className="py-16 sm:py-24">
        <div className="mx-auto max-w-[800px] px-6">
          <div className="flex items-center gap-4 mb-6">
            <span className="font-sans text-xs uppercase tracking-[0.05em] font-semibold text-secondary">
              {formatDate(post.date)}
            </span>
            <span className="font-sans text-xs uppercase tracking-[0.05em] font-semibold text-secondary">
              {post.category}
            </span>
          </div>
          <h1 className="font-serif text-[2rem] sm:text-[2.75rem] lg:text-[3.5rem] font-normal tracking-[-0.02em] text-on-background leading-[1.15] mb-12">
            {post.title}
          </h1>
          <div className="prose mx-auto">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {post.content}
            </ReactMarkdown>
          </div>
        </div>
      </article>
    </>
  );
}
