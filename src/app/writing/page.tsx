import { Metadata } from 'next';
import PostCard from '@/components/blog/PostCard';
import { getPublishedPosts } from '@/lib/dummy-data';

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Essays, critiques, and notes on craft, curation, and the quiet art of observation.',
};

export default function WritingPage() {
  const posts = getPublishedPosts();

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-[800px] px-6">
        <h1 className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-secondary mb-12">
          Writing
        </h1>
        <div className="space-y-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
