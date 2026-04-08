import Link from 'next/link';
import { Post } from '@/types';
import PostCard from '@/components/blog/PostCard';

export default function FeaturedWriting({ posts }: { posts: Post[] }) {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-[800px] px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-secondary">
            Featured Writing
          </h2>
          <Link
            href="/writing"
            className="font-sans text-xs uppercase tracking-[0.05em] font-semibold text-primary transition-opacity duration-300 hover:opacity-60"
          >
            View All
          </Link>
        </div>
        <div className="space-y-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
