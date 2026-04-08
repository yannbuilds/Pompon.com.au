import Link from 'next/link';
import { Post } from '@/types';

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: '2-digit',
  }).toUpperCase();
}

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="py-8">
      <div className="flex items-center gap-4 mb-3">
        <span className="font-sans text-xs uppercase tracking-[0.05em] font-semibold text-secondary">
          {formatDate(post.date)}
        </span>
        <span className="font-sans text-xs uppercase tracking-[0.05em] font-semibold text-secondary">
          {post.category}
        </span>
      </div>
      <Link href={`/writing/${post.slug}`} className="group">
        <h3 className="font-serif text-[1.75rem] font-medium tracking-[-0.01em] text-on-background mb-3 transition-opacity duration-300 group-hover:opacity-60">
          {post.title}
        </h3>
      </Link>
      <p className="font-serif text-base leading-relaxed text-primary max-w-[55ch]">
        {post.excerpt}
      </p>
    </article>
  );
}
